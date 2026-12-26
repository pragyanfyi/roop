import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from "@roop/ui";

const disks = [
  { name: "System", used: 40 },
  { name: "Photos", used: 70 },
  { name: "Backups", used: 92 },
];

export default function MeterStatus() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      {disks.map(({ name, used }) => (
        <Meter key={name} value={used} low={60} high={80} optimum={0}>
          <MeterLabel>{name}</MeterLabel>
          <MeterValue />
          <MeterTrack>
            <MeterIndicator />
          </MeterTrack>
        </Meter>
      ))}
    </div>
  );
}
