export type BedStatus = "occupied" | "vacant" | "cleaning"

export interface Bed {
  bedNo: string
  status: BedStatus
  patientName?: string
}

export interface Ward {
  id: string
  name: string
  department: string
  beds: Bed[]
}

export const mockWards: Ward[] = [
  {
    id: "ward_general",
    name: "General Ward",
    department: "General Medicine",
    beds: [
      { bedNo: "G-01", status: "occupied", patientName: "Sunita Devi" },
      { bedNo: "G-02", status: "vacant" },
      { bedNo: "G-03", status: "occupied", patientName: "Meena Rathi" },
      { bedNo: "G-04", status: "cleaning" },
      { bedNo: "G-05", status: "vacant" },
      { bedNo: "G-06", status: "occupied", patientName: "Harish Chandra" },
    ],
  },
  {
    id: "ward_gyne",
    name: "Gynecology Ward",
    department: "Gynecology",
    beds: [
      { bedNo: "W3-07", status: "occupied", patientName: "Pooja Nair" },
      { bedNo: "W3-08", status: "occupied", patientName: "Meera Joshi" },
      { bedNo: "W3-09", status: "vacant" },
      { bedNo: "W3-10", status: "cleaning" },
      { bedNo: "W3-11", status: "vacant" },
    ],
  },
  {
    id: "ward_ortho",
    name: "Orthopedics Ward",
    department: "Orthopedics",
    beds: [
      { bedNo: "O-01", status: "occupied", patientName: "Deepak Yadav" },
      { bedNo: "O-02", status: "vacant" },
      { bedNo: "O-03", status: "occupied", patientName: "Kiran Bedi" },
      { bedNo: "O-04", status: "vacant" },
    ],
  },
  {
    id: "ward_pedia",
    name: "Pediatrics Ward",
    department: "Pediatrics",
    beds: [
      { bedNo: "P-01", status: "occupied", patientName: "Arjun Patel" },
      { bedNo: "P-02", status: "vacant" },
      { bedNo: "P-03", status: "cleaning" },
      { bedNo: "P-04", status: "vacant" },
    ],
  },
  {
    id: "ward_cardio",
    name: "Cardiology Ward",
    department: "Cardiology",
    beds: [
      { bedNo: "C-01", status: "occupied", patientName: "Ramesh Gupta" },
      { bedNo: "C-02", status: "occupied", patientName: "Anita Desai" },
      { bedNo: "C-03", status: "vacant" },
    ],
  },
  {
    id: "ward_icu",
    name: "ICU",
    department: "Critical Care",
    beds: [
      { bedNo: "ICU-01", status: "occupied", patientName: "Vinod Kumar" },
      { bedNo: "ICU-02", status: "occupied", patientName: "Lata Sharma" },
      { bedNo: "ICU-03", status: "vacant" },
      { bedNo: "ICU-04", status: "cleaning" },
    ],
  },
]
