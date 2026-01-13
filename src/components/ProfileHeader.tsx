import { Diamond } from "lucide-react";

interface ProfileHeaderProps {
  username: string;
  status: string;
  joinDate: string;
}

const ProfileHeader = ({ username, status, joinDate }: ProfileHeaderProps) => {
  return (
    <div className="flex flex-col items-start gap-1">
      <div className="flex items-center gap-2">
        <h1 className="font-display text-3xl md:text-4xl font-bold neon-text tracking-wider">
          {username}
          <span className="animate-pulse">|</span>
        </h1>
      </div>
      <div className="flex items-center gap-2 text-primary">
        <Diamond className="w-5 h-5" />
        <span className="text-muted-foreground text-sm">FOUNDER OF LEE FAMILY</span>
      </div>
      <p className="text-lg text-muted-foreground mt-1">{status}</p>
      <p className="text-sm text-muted-foreground/70">{joinDate}</p>
    </div>
  );
};

export default ProfileHeader;
