import avatarImage from "@/assets/avatar.jpg";
import { Gamepad2 } from "lucide-react";

interface ActivityCardProps {
  username: string;
  activity: string;
  game: string;
}

const ActivityCard = ({ username, activity, game }: ActivityCardProps) => {
  return (
    <div className="glass-card p-4 flex items-center gap-4 w-full max-w-sm opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}>
      <div className="relative">
        <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-primary/30">
          <img
            src={avatarImage}
            alt={username}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute -bottom-1 -right-1 text-xl">🌙</div>
      </div>
      <div className="flex-1">
        <h3 className="font-semibold text-foreground">{username}</h3>
        <p className="text-sm text-muted-foreground flex items-center gap-2">
          <Gamepad2 className="w-4 h-4 text-neon-green" />
          <span className="text-muted-foreground">{activity}</span>
          <span className="text-foreground font-medium">{game}</span>
        </p>
      </div>
    </div>
  );
};

export default ActivityCard;
