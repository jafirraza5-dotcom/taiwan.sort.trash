export type DustbinKind = 'trash' | 'containers' | 'paper' | 'paperContainers' | 'food' | 'battery';

export type DustbinSign = {
  kind: DustbinKind;
  hex: string;
  bg: string;
  ring: string;
  text: string;
  en: string;
  zh: string;
};

export function dustbinSign(bin: string): DustbinSign {
  if (bin.startsWith('General Trash')) {
    return { kind: 'trash', hex: '#DC2626', bg: 'bg-[#DC2626]', ring: 'ring-[#DC2626]', text: 'text-[#DC2626]', en: 'General Trash', zh: '一般垃圾' };
  }
  if (bin.startsWith('Plastic Containers') || bin.startsWith('Glass Containers') || bin.startsWith('Metal Containers') || bin.startsWith('Styrofoam') || bin.startsWith('Other Plastics') || bin.startsWith('High-Pressure') || bin.startsWith('Clean Plastic Bags')) {
    return { kind: 'containers', hex: '#2563EB', bg: 'bg-[#2563EB]', ring: 'ring-[#2563EB]', text: 'text-[#2563EB]', en: 'Containers', zh: '容器類' };
  }
  if (bin.startsWith('Paper Containers')) {
    return { kind: 'paperContainers', hex: '#0D9488', bg: 'bg-[#0D9488]', ring: 'ring-[#0D9488]', text: 'text-[#0D9488]', en: 'Paper Containers', zh: '廢紙容器' };
  }
  if (bin.startsWith('Plain Waste Paper')) {
    return { kind: 'paper', hex: '#16A34A', bg: 'bg-[#16A34A]', ring: 'ring-[#16A34A]', text: 'text-[#16A34A]', en: 'Plain Waste Paper', zh: '一般紙類' };
  }
  if (bin.includes('Food Waste') || bin.includes('Cooking Oil')) {
    return { kind: 'food', hex: '#EA580C', bg: 'bg-[#EA580C]', ring: 'ring-[#EA580C]', text: 'text-[#EA580C]', en: 'Food Waste', zh: '廚餘' };
  }
  if (bin.includes('Battery') || bin.includes('Lead-Acid') || bin.includes('Electronics') || bin.includes('Appliances') || bin.includes('Lighting')) {
    return { kind: 'battery', hex: '#D97706', bg: 'bg-[#D97706]', ring: 'ring-[#D97706]', text: 'text-[#D97706]', en: 'Battery / 3C', zh: '廢乾電池/3C' };
  }
  return { kind: 'trash', hex: '#DC2626', bg: 'bg-[#DC2626]', ring: 'ring-[#DC2626]', text: 'text-[#DC2626]', en: 'General Trash', zh: '一般垃圾' };
}
