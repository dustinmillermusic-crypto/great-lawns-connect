import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Calendar, Star, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";
import logoUrl from "@assets/GreatLawns-Badge_1766082704951.png";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Home() {
  return (
    <div className="min-h-screen p-6 flex flex-col items-center max-w-md mx-auto">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white/20 backdrop-blur-sm p-6 rounded-2xl w-full"
      >
        <div className="flex flex-col items-center mb-6">
          <div className="w-50 h-50 mb-2 flex items-center justify-center">
            <img src={logoUrl} alt="Great Lawns Logo" className="w-full h-full object-contain drop-shadow-lg" />
          </div>
          <h1 className="text-2xl font-semibold text-white text-center drop-shadow-md">Great Lawns Connect</h1>
          <p className="text-white/80 mt-2 text-center drop-shadow">Technician Portal</p>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="w-full flex flex-col gap-8"
        >
          <Link href="/book">
            <motion.div variants={item} className="cursor-pointer w-full">
              <Card className="p-5 flex items-center gap-4 hover:shadow-lg transition-all border-l-4 border-l-primary hover:scale-[1.02] active:scale-[0.98] border">
                <div className="bg-primary/10 p-5 rounded-xl shrink-0">
                  <Calendar className="w-10 h-10 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-foreground">Book Consultation</h3>
                  <p className="text-sm text-muted-foreground">Schedule a new appointment</p>
                </div>
              </Card>
            </motion.div>
          </Link>

          <Link href="/google-review">
            <motion.div variants={item} className="cursor-pointer w-full">
              <Card className="p-5 flex items-center gap-4 hover:shadow-lg transition-all border-l-4 border-l-blue-500 hover:scale-[1.02] active:scale-[0.98] border">
                <div className="bg-blue-50 p-5 rounded-xl shrink-0">
                  <Star className="w-10 h-10 text-blue-500" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-foreground">Google Review</h3>
                  <p className="text-sm text-muted-foreground">Share feedback on Google</p>
                </div>
              </Card>
            </motion.div>
          </Link>

          <Link href="/ramblin-review">
            <motion.div variants={item} className="cursor-pointer w-full">
              <Card className="p-5 flex items-center gap-4 hover:shadow-lg transition-all border-l-4 border-l-orange-500 hover:scale-[1.02] active:scale-[0.98] border">
                <div className="bg-orange-50 p-5 rounded-xl shrink-0">
                  <MessageSquare className="w-10 h-10 text-orange-500" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-foreground">Ramblin Review</h3>
                  <p className="text-sm text-muted-foreground">Alternative review option</p>
                </div>
              </Card>
            </motion.div>
          </Link>
        </motion.div>
      </motion.div>

      <footer className="mt-auto py-8 text-center text-xs text-white drop-shadow">
        <p>© 2025 Great Lawns Turf Care, LLC</p>
      </footer>
    </div>
  );
}