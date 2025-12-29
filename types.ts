
export enum SteelType {
  H_BEAM = 'H型鋼',
  I_BEAM = 'I型鋼',
  CHANNEL = '槽鋼',
  C_CHANNEL = 'C型鋼',
  LIGHT_GAUGE = '輕量型鋼',
  ANGLE = '等邊角鋼',
  UNEQUAL_ANGLE = '不等邊角鋼',
  REBAR = '竹節鋼筋',
  PLATE = '鋼板',
  SQUARE_TUBE = '方管',
  RECT_TUBE = '扁管',
  ROUND_PIPE = '圓管',
  RAIL = '鋼軌',
  SHEET_PILE = '鋼版樁'
}

export interface SteelData {
  id: string;
  type: SteelType;
  spec: string; // e.g., "200x100x5.5x8"
  unitWeight: number; // kg/m or kg/m2
  dimensions: {
    h?: number;
    b?: number;
    t1?: number;
    t2?: number;
    r?: number;
    diameter?: number;
    outerDiameter?: number;
  };
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
