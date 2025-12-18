import { QRCodePage } from "@/components/qr-code-page";

export default function RamblinReview() {
  return (
    <QRCodePage 
      title="Leave a Ramblin Review" 
      description="No Google account? No problem. Scan here to leave a review."
      url="https://ramblinreviews.com/example"
      color="#EA580C" // orange-600
    />
  );
}