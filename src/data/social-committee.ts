import { getStaffMember } from "@/data/staff";

export const committeeHead = getStaffMember("ndum-sepherine-keng");

export const committeeMembers = [
  { ...getStaffMember("lukong-julius"), role: "Obstetrics Kit Management Unit" },
  { ...getStaffMember("fon-eveline-mundi"), role: "Computerized Stock Management Unit" },
  { ...getStaffMember("fopa-tembong-alida"), role: "Laboratory Unit" },
  getStaffMember("asafor-atungombi-animbom"),
  getStaffMember("ngwana-alphonse"),
  { ...getStaffMember("tamajong-divine-ambe"), role: "Regional Medical Store - Storekeeper" },
];
