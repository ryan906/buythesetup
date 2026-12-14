export function throwValues({ solve, aspect, size, ratio, distance }) {
  const [w, h] = aspect.split(":").map(Number);
  const fraction = w / Math.hypot(w, h);
  if (solve === "size") size = (distance * 12) / ratio / fraction;
  const width = size * fraction;
  if (solve === "distance") distance = (width * ratio) / 12;
  if (solve === "ratio") ratio = (distance * 12) / width;
  return { size, ratio, distance, width, height: (width * h) / w };
}
export function connections({ output, speakers, amp }) {
  const receiver = speakers === "passive";
  const hasStage = receiver && (amp === "both" || amp === "none");
  const phono = output === "phono" || (output === "switch" && hasStage);
  const preamp = phono && !hasStage;
  const switchLabel = phono ? "PHONO" : "LINE";
  const path = ["Turntable · " + switchLabel];
  if (preamp) path.push("Phono preamp");
  if (receiver) path.push("Amp · " + (phono && !preamp ? "PHONO" : "LINE"));
  path.push(receiver ? "Passive speakers" : "Powered speakers");
  const parts = [speakers];
  if (output === "switch") parts.push("switch");
  if (preamp) parts.push("preamp");
  if (receiver && amp === "none") parts.push("receiver");
  const title =
    output === "switch"
      ? "Set the switch to " + switchLabel
      : preamp
        ? "Add a phono preamp"
        : phono
          ? "Use the PHONO input"
          : "Use a line input";
  const message = [
    receiver && amp === "none"
      ? "Choose an amplifier or receiver with a compatible " +
        (phono ? "phono" : "line") +
        " input."
      : "",
    preamp ? "Connect the turntable to a separate phono preamp." : "",
    receiver
      ? (phono && !preamp
          ? "Use the receiver’s phono input."
          : "Feed a line input such as AUX on the amplifier.") +
        " Run speaker wire to the passive pair."
      : "Connect the " +
        (preamp ? "preamp" : "turntable") +
        " to a line input on the powered speakers. You can skip the receiver.",
  ]
    .filter(Boolean)
    .join(" ");
  return { path, parts, title, message };
}
