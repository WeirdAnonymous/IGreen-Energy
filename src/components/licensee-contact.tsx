import { MessageCircle, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { whatsappUrl } from "@/lib/contact";

/** Links do WhatsApp (wa.me etc.) abrem esta telinha em vez do aviso "Open external link?" */
export function isWhatsAppLink(href?: string) {
  return Boolean(href && /^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com|whatsapp\.com)\b/i.test(href));
}

export function LicenseeContactDialog({
  open,
  onOpenChange,
  connection,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  connection?: string;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="ig-contact-dialog">
        <DialogHeader>
          <div className="ig-contact-dialog__icon">
            <UserRound size={22} />
          </div>
          <DialogTitle>Falar com o licenciado</DialogTitle>
          <DialogDescription>
            O licenciado conversa com você sobre o seu caso, tira as dúvidas que a Sol não
            consegue resolver e explica os próximos passos, sem pressão.
          </DialogDescription>
        </DialogHeader>
        <p className="ig-contact-dialog__note">
          A conversa abre no seu WhatsApp, já com uma mensagem pronta. Se preferir, é só continuar
          com a Sol.
        </p>
        <div className="ig-contact-dialog__actions">
          <Button size="lg" asChild>
            <a
              href={whatsappUrl(connection)}
              target="_blank"
              rel="noreferrer"
              onClick={() => onOpenChange(false)}
            >
              <MessageCircle />
              Abrir WhatsApp
            </a>
          </Button>
          <Button size="lg" variant="outline" onClick={() => onOpenChange(false)}>
            Continuar com a Sol
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
