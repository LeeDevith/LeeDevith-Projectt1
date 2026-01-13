import citySkyline from "@/assets/city-skyline.jpg";
import NeonAvatar from "@/components/NeonAvatar";
import ProfileHeader from "@/components/ProfileHeader";
import ActivityCard from "@/components/ActivityCard";
import ServerCard from "@/components/ServerCard";
import SocialIcons from "@/components/SocialIcons";
import SoundToggle from "@/components/SoundToggle";

const Index = () => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${citySkyline})` }}
      >
        {/* Dark overlay with gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/90" />
        <div className="absolute inset-0 bg-background/40" />
      </div>

      {/* Sound Toggle */}
      <SoundToggle />

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-12">
        <div className="flex flex-col items-center gap-8 max-w-lg w-full">
          {/* Profile Section */}
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 w-full">
            <NeonAvatar size="lg" />
            <ProfileHeader
              username="Lee Devith"
              status="ツ Trem jea bros smos mneak ツ "
              joinDate="Joined 11 months ago"
            />
          </div>

          {/* Activity Card */}
          <ActivityCard
            username="Lee Devith"
            activity="Playing"
            game="VALORANT"
          />

          {/* Server Card */}
          <ServerCard
            serverName="LEE FAMILYツ"
            serverIcon="🦢"
            online={60}
            members={437}
            onJoin={() => window.open("https://discord.gg/qBJN4QcxCz", "_blank")}
          />

          {/* Social Icons */}
          <div className="mt-4">
            <SocialIcons />
          </div>
        </div>
      </main>

      {/* Subtle scanline effect */}
      <div className="pointer-events-none fixed inset-0 z-20 opacity-[0.02]" style={{
        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, hsl(var(--foreground)) 2px, hsl(var(--foreground)) 4px)'
      }} />
    </div>
  );
};

export default Index;
