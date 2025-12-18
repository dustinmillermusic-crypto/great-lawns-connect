import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Calendar, Star, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";
import logoUrl from "@assets/GreatLawns-Badge-DarkBackground_1766082828462.png";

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
        className="flex flex-col items-center mt-8 mb-12"
      >
        <div className="w-32 h-32 mb-4 flex items-center justify-center">
          <img src={logoUrl} alt="Great Lawns Logo" className="w-full h-full object-contain drop-shadow-lg" />
        </div>
        <h1 className="text-3xl font-semibold text-white text-center drop-shadow-md">Great Lawns<br/>Connect</h1>
        <p className="text-white/80 mt-2 text-center drop-shadow">Technician Portal</p>
      </motion.div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="w-full space-y-4"
      >
        <Link href="/book">
          <motion.div variants={item} className="cursor-pointer">
            <Card className="p-6 flex items-center gap-4 hover:shadow-lg transition-all border-l-4 border-l-primary hover:scale-[1.02] active:scale-[0.98]">
              <div className="bg-primary/10 p-3 rounded-xl">
                <Calendar className="w-8 h-8 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-foreground">Book Consultation</h3>
                <p className="text-sm text-muted-foreground">Schedule a new appointment</p>
              </div>
            </Card>
          </motion.div>
        </Link>

        <Link href="/google-review">
          <motion.div variants={item} className="cursor-pointer">
            <Card className="p-6 flex items-center gap-4 hover:shadow-lg transition-all border-l-4 border-l-blue-500 hover:scale-[1.02] active:scale-[0.98]">
              <div className="bg-blue-50 p-3 rounded-xl">
                <Star className="w-8 h-8 text-blue-500" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-foreground">Google Review</h3>
                <p className="text-sm text-muted-foreground">Share feedback on Google</p>
              </div>
            </Card>
          </motion.div>
        </Link>

        <Link href="/ramblin-review">
          <motion.div variants={item} className="cursor-pointer">
            <Card className="p-6 flex items-center gap-4 hover:shadow-lg transition-all border-l-4 border-l-orange-500 hover:scale-[1.02] active:scale-[0.98]">
              <div className="bg-orange-50 p-3 rounded-xl">
                <MessageSquare className="w-8 h-8 text-orange-500" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-foreground">Ramblin Review</h3>
                <p className="text-sm text-muted-foreground">Alternative review option</p>
              </div>
            </Card>
          </motion.div>
        </Link>
      </motion.div>

      <footer className="mt-auto py-8 text-center text-xs text-white/70 drop-shadow">
        <p>© 2025 Great Lawns Turf Care</p>
      </footer>
    </div>
  );
}