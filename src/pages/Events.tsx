import { Calendar, MapPin, Users, Ticket } from 'lucide-react';
import { motion } from 'motion/react';

const EVENTS = [
  {
    id: 'e1',
    title: 'PDEU Sunset Jam',
    college: 'PDEU',
    date: 'May 15, 6:00 PM',
    location: 'Open Theatre',
    rsvps: 42,
    crushUsers: 18,
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800'
  },
  {
    id: 'e2',
    title: 'DAIICT Tech Night',
    college: 'DAIICT',
    date: 'May 18, 8:00 PM',
    location: 'Main Auditorium',
    rsvps: 156,
    crushUsers: 45,
    image: 'https://images.unsplash.com/photo-1540575861501-7cf05a4b175a?w=800'
  }
];

export default function Events() {
  return (
    <div className="min-h-screen bg-off-white pb-20">
      <header className="p-6">
        <h1 className="text-3xl font-bold text-dark tracking-tight">Campus Events</h1>
        <p className="text-muted italic">"Meet your match in the real world."</p>
      </header>

      <div className="px-6 space-y-6">
        {EVENTS.map((event, i) => (
          <motion.div 
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-[32px] overflow-hidden border border-muted/10 hinge-card-shadow"
          >
            <div className="relative aspect-video">
              <img src={event.image} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-dark">
                {event.college}
              </div>
            </div>
            
            <div className="p-6 md:p-8">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-extrabold text-dark leading-tight">{event.title}</h2>
                <div className="bg-campus-amber text-white p-2 rounded-2xl shadow-lg shadow-campus-amber/20">
                   <Calendar size={20} />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-off-white p-4 rounded-2xl border border-muted/5">
                  <span className="text-[10px] uppercase font-bold text-muted block mb-1">Date & Time</span>
                  <p className="text-sm font-bold text-dark">{event.date}</p>
                </div>
                <div className="bg-off-white p-4 rounded-2xl border border-muted/5">
                  <span className="text-[10px] uppercase font-bold text-muted block mb-1">Location</span>
                  <p className="text-sm font-bold text-dark truncate">{event.location}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-muted/5">
                <div className="flex items-center gap-3">
                   <div className="flex -space-x-3">
                      {[1, 2, 3, 4].map(j => (
                        <div key={j} className="w-8 h-8 rounded-full border-2 border-white bg-muted/20 overflow-hidden shadow-sm">
                          <img src={`https://i.pravatar.cc/100?img=${j + 15}`} />
                        </div>
                      ))}
                   </div>
                   <div className="flex flex-col">
                     <span className="text-xs font-bold text-dark">{event.crushUsers}+ Crushers</span>
                     <span className="text-[10px] font-medium text-muted uppercase tracking-wider">Are attending</span>
                   </div>
                </div>
                <button className="bg-crush-pink text-white px-8 py-3 rounded-full font-bold text-sm shadow-xl shadow-crush-pink/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2">
                   Join Event <Ticket size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
