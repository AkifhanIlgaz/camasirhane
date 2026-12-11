"use client";

import type { Machine, WashRequest } from "@/types";

import { useState } from "react";
import { doc, serverTimestamp, writeBatch } from "firebase/firestore";
import {
  AlertDialog,
  Button,
  Card,
  Label,
  Modal,
  TextArea,
  TextField,
  toast,
  useOverlayState,
} from "@heroui/react";

import { auth, db } from "@/lib/firebase";
import { formatDateTime, formatMoney } from "@/lib/format";
import { RequestInfo } from "@/components/camasirci/request-info";

/** İptal notu üst sınırı (sunucuda da aynı: app/api/cancel). */
const NOTE_MAX = 200;

export function QueueTab({
  machines,
  requests,
}: {
  machines: Machine[];
  requests: WashRequest[];
}) {
  const [selected, setSelected] = useState<WashRequest | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const modal = useOverlayState();
  const [cancelling, setCancelling] = useState<WashRequest | null>(null);
  const [cancelSaving, setCancelSaving] = useState(false);
  const [cancelNote, setCancelNote] = useState("");

  const waiting = requests.filter((r) => r.status === "bekliyor");
  // Başka biri isteği atar ya da iptal ederse istek sıradan düşer; pencere de kapanır.
  const cancelOpen =
    cancelling !== null && waiting.some((r) => r.id === cancelling.id);
  const freeMachines = machines.filter(
    (m) => m.requestId === null && m.type !== "kurutma",
  );

  const open = (request: WashRequest) => {
    setSelected(request);
    setError(null);
    modal.open();
  };

  const assign = async (machine: Machine) => {
    if (!selected) return;

    setSaving(true);
    setError(null);
    try {
      const batch = writeBatch(db);

      batch.update(doc(db, "requests", selected.id), {
        status: "yikaniyor",
        machineId: machine.id,
        startedAt: serverTimestamp(),
      });
      batch.update(doc(db, "machines", machine.id), { requestId: selected.id });
      await batch.commit();
      modal.close();
      toast.success(`${machine.name} başlatıldı.`);
    } catch {
      setError("Atama yapılamadı. Tekrar deneyin.");
    } finally {
      setSaving(false);
    }
  };

  const cancel = async () => {
    if (!cancelling) return;

    setCancelSaving(true);
    try {
      const idToken = await auth.currentUser?.getIdToken();

      if (!idToken) {
        toast.danger("Oturumunuz kapanmış. Lütfen tekrar giriş yapın.");

        return;
      }

      const res = await fetch("/api/cancel", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          requestId: cancelling.id,
          note: cancelNote.trim(),
        }),
      });

      if (!res.ok) {
        const { error } = (await res.json().catch(() => ({}))) as {
          error?: string;
        };

        if (error === "not-waiting" || error === "not-found") {
          toast.danger("İstek artık sırada değil.");
          setCancelling(null);
        } else {
          toast.danger("İptal edilemedi. Tekrar deneyin.");
        }

        return;
      }

      const { refunded } = (await res.json().catch(() => ({}))) as {
        refunded?: number;
      };

      toast.success(
        refunded
          ? `${cancelling.studentNo} numaralı talebenin isteği iptal edildi, ${formatMoney(refunded)} iade edildi.`
          : `${cancelling.studentNo} numaralı talebenin isteği iptal edildi. Talebe hesabı bulunamadığı için iade yapılmadı.`,
      );
      setCancelling(null);
    } catch {
      toast.danger("İptal edilemedi. Tekrar deneyin.");
    } finally {
      setCancelSaving(false);
    }
  };

  return (
    <>
      {waiting.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted">Sırada istek yok.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {waiting.map((r, i) => (
            <li key={r.id}>
              <Card>
                <Card.Content className="gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <RequestInfo request={r} />
                    <span className="shrink-0 text-xs text-muted">
                      #{i + 1}
                      {r.createdAt
                        ? ` · ${formatDateTime(r.createdAt.toDate())}`
                        : ""}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      className="flex-1"
                      size="sm"
                      onPress={() => open(r)}
                    >
                      Makineye ata ve başlat
                    </Button>
                    <Button
                      size="sm"
                      variant="danger-soft"
                      onPress={() => {
                        setCancelNote("");
                        setCancelling(r);
                      }}
                    >
                      İptal et
                    </Button>
                  </div>
                </Card.Content>
              </Card>
            </li>
          ))}
        </ul>
      )}

      <Modal.Backdrop isOpen={modal.isOpen} onOpenChange={modal.setOpen}>
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-sm">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>Makine seçin</Modal.Heading>
              <p className="mt-1 text-sm text-muted">
                Talebe No: {selected?.studentNo}
              </p>
            </Modal.Header>
            <Modal.Body className="p-6">
              {freeMachines.length === 0 ? (
                <p className="text-sm text-muted">
                  Boş makine yok. Makineler sekmesinden makine ekleyin ya da bir
                  yıkamanın bitmesini bekleyin.
                </p>
              ) : (
                <div className="flex flex-col gap-2">
                  {freeMachines.map((m) => (
                    <Button
                      key={m.id}
                      fullWidth
                      isDisabled={saving}
                      variant="secondary"
                      onPress={() => assign(m)}
                    >
                      {m.name}
                    </Button>
                  ))}
                </div>
              )}
              {error && <p className="mt-3 text-sm text-danger">{error}</p>}
            </Modal.Body>
            <Modal.Footer>
              <Button slot="close" variant="secondary">
                Vazgeç
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>

      <AlertDialog.Backdrop
        isOpen={cancelOpen}
        onOpenChange={(isOpen) =>
          !isOpen && !cancelSaving && setCancelling(null)
        }
      >
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-sm">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger" />
              <AlertDialog.Heading>İstek iptal edilsin mi?</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>
                {cancelling?.studentNo} numaralı talebenin isteği sıradan
                silinecek ve {cancelling ? formatMoney(cancelling.price) : ""}{" "}
                bakiyesine geri yüklenecek.
              </p>
              <TextField
                fullWidth
                className="mt-4"
                isDisabled={cancelSaving}
                maxLength={NOTE_MAX}
                value={cancelNote}
                onChange={setCancelNote}
              >
                <Label>Talebeye not (isteğe bağlı)</Label>
                <TextArea
                  placeholder="Örn. çamaşırda boya akıtacak bir şey var."
                  rows={3}
                />
                <span className="text-xs text-muted tabular-nums">
                  {cancelNote.length}/{NOTE_MAX}
                </span>
              </TextField>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button isDisabled={cancelSaving} slot="close" variant="tertiary">
                Vazgeç
              </Button>
              <Button
                isPending={cancelSaving}
                variant="danger"
                onPress={cancel}
              >
                İptal et
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </>
  );
}
