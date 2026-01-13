import { Users } from "lucide-react";

interface ServerCardProps {
  serverName: string;
  serverIcon: string;
  online: number;
  members: number;
  onJoin?: () => void;
}

const ServerCard = ({ serverName, serverIcon, online, members, onJoin }: ServerCardProps) => {
  return (
    <div className="glass-card p-4 flex items-center gap-4 w-full max-w-sm opacity-0 animate-fade-in" style={{ animationDelay: "0.4s" }}>
      <div className="w-14 h-14 rounded-xl bg-background flex items-center justify-center text-2xl overflow-hidden">
        {serverIcon}
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="text-lg">🏆</span>
          <h3 className="font-semibold text-foreground">{serverName}</h3>
        </div>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <span className="status-online"></span>
            <span>{online} Online</span>
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-3 h-3" />
            <span>{members} Members</span>
          </span>
        </div>
      </div>
      <button onClick={onJoin} className="btn-join">
        Join
      </button>
    </div>
  );
};

export default ServerCard;
