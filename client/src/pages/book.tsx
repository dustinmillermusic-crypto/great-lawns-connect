import { QRCodePage } from "@/components/qr-code-page";

export default function BookConsultation() {
  return (
    <QRCodePage 
      title="Book a Consultation" 
      description="Scan this code to schedule an appointment with our team."
      url="https://oncehub.com/greatlawnsdustin"
      color="#166534" // green-800
    />
  );
}