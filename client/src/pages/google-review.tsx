import { QRCodePage } from "@/components/qr-code-page";

export default function GoogleReview() {
  return (
    <QRCodePage 
      title="Leave a Google Review" 
      description="We'd love to hear your feedback! Scan to rate us on Google."
      url="https://g.page/r/CfPfpyCNdl2FEAI/review"
      color="#2563EB" // blue-600
    />
  );
}