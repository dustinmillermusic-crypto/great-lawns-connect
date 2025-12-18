import { QRCodeSVG } from "qrcode.react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BackButton } from "@/components/ui/back-button";
import { motion } from "framer-motion";

interface QRCodePageProps {
  title: string;
  description: string;
  url: string;
  color?: string;
}

export function QRCodePage({ title, description, url, color = "#2F855A" }: QRCodePageProps) {
  return (
    <div className="min-h-screen bg-background p-6 flex flex-col items-center justify-center max-w-md mx-auto relative">
      <div className="absolute top-6 left-6">
        <BackButton />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full"
      >
        <Card className="w-full border-none shadow-xl bg-white/80 backdrop-blur-sm overflow-hidden">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-2xl font-bold text-primary">{title}</CardTitle>
            <CardDescription className="text-base text-muted-foreground">{description}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center p-8 pt-6">
            <div className="bg-white p-4 rounded-2xl shadow-inner border border-border">
              <QRCodeSVG 
                value={url} 
                size={240}
                level="H"
                includeMargin={true}
                fgColor={color}
              />
            </div>
            <p className="mt-6 text-sm text-center text-muted-foreground font-medium">
              Point your camera at the code to scan
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}