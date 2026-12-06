// src/__test__/searchFilter.test.ts
import {
  Proposal,
  filterBySearch,
  filterByStatus,
  filterByRoom,
  filterByOrganization,
  filterByDateRange,
} from "../utils/filter";

describe("Filter 1: Pencarian Judul Proposal (Search Keyword)", () => {
  const mockProposals: Proposal[] = [
    { id: "1", title: "Webinar AI & Cloud 2026", room: "Room 1", date: "2026-10-12", status: "Disetujui", organization: "Himpunan Informatika" },
    { id: "2", title: "CodeFest Inter-Kampus", room: "Room 2", date: "2026-10-25", status: "Pending", organization: "Himpunan Informatika" },
    { id: "3", title: "Makrab Angkatan 2026", room: "Other", date: "2026-11-05", status: "Pending", organization: "Himpunan Informatika" },
  ];

  test("mengembalikan semua proposal jika keyword pencarian kosong", () => {
    const result = filterBySearch(mockProposals, "");
    expect(result).toHaveLength(3);
  });

  test("menyaring proposal berdasarkan sebagian kata kunci judul secara case-insensitive", () => {
    const result = filterBySearch(mockProposals, "codefest");
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("CodeFest Inter-Kampus");
  });

  test("mengembalikan array kosong jika judul proposal tidak ditemukan", () => {
    const result = filterBySearch(mockProposals, "Workshop Robotik");
    expect(result).toHaveLength(0);
  });

  test("hanya akun Kemahasiswaan yang dapat mencari berdasarkan nama himpunan lewat search", () => {
    const resultKemahasiswaan = filterBySearch(mockProposals, "Informatika", "Kemahasiswaan");
    const resultNonKemahasiswaan = filterBySearch(mockProposals, "Informatika", "Informatika");
    const resultGuest = filterBySearch(mockProposals, "Informatika");
    expect(resultKemahasiswaan).toHaveLength(3);
    expect(resultNonKemahasiswaan).toHaveLength(0);
    expect(resultGuest).toHaveLength(0);
  });
});

describe("Filter 2: Status Persetujuan Proposal (Status Filter)", () => {
  const mockProposals: Proposal[] = [
    { id: "PRP-001", title: "Proposal Latihan Kepemimpinan", room: "Ruangan 1", date: "2026-10-14", status: "PENDING", organization: "Himpunan Informatika" },
    { id: "PRP-002", title: "Workshop Web & AI", room: "Ruangan 2", date: "2026-10-20", status: "APPROVED", organization: "Himpunan Informatika" },
    { id: "PRP-003", title: "Malam Keakraban", room: "Lainnya", date: "2026-11-05", status: "REVISE", organization: "Himpunan Informatika" },
  ];

  test("mengembalikan semua proposal jika status bernilai 'ALL' atau kosong", () => {
    const resultAll = filterByStatus(mockProposals, "ALL");
    const resultEmpty = filterByStatus(mockProposals, "");
    expect(resultAll).toHaveLength(3);
    expect(resultEmpty).toHaveLength(3);
  });

  test("menyaring proposal yang berstatus PENDING dengan tepat", () => {
    const result = filterByStatus(mockProposals, "PENDING");
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("PRP-001");
    expect(result[0].status).toBe("PENDING");
  });

  test("menyaring proposal yang berstatus APPROVED dengan tepat", () => {
    const result = filterByStatus(mockProposals, "APPROVED");
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("PRP-002");
  });
});

describe("Filter 3: Pemilihan Ruangan / Lokasi Proposal (Room Filter)", () => {
  const mockProposals: Proposal[] = [
    { id: "PRP-001", title: "Proposal Latihan Kepemimpinan", room: "Ruangan 1", date: "2026-10-14", status: "PENDING", organization: "Himpunan Informatika" },
    { id: "PRP-002", title: "Workshop Web & AI", room: "Ruangan 2", date: "2026-10-20", status: "APPROVED", organization: "Himpunan Informatika" },
    { id: "PRP-003", title: "Malam Keakraban", room: "Lainnya", date: "2026-11-05", status: "REVISE", organization: "Himpunan Informatika" },
  ];

  test("mengembalikan semua proposal jika filter ruangan bernilai 'ALL' atau kosong", () => {
    const resultAll = filterByRoom(mockProposals, "ALL");
    const resultEmpty = filterByRoom(mockProposals, "");
    expect(resultAll).toHaveLength(3);
    expect(resultEmpty).toHaveLength(3);
  });

  test("menyaring proposal berdasarkan 'Ruangan 1' secara tepat", () => {
    const result = filterByRoom(mockProposals, "Ruangan 1");
    expect(result).toHaveLength(1);
    expect(result[0].room).toBe("Ruangan 1");
    expect(result[0].id).toBe("PRP-001");
  });

  test("menyaring proposal berdasarkan 'Lainnya' dengan benar", () => {
    const result = filterByRoom(mockProposals, "Lainnya");
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("PRP-003");
  });
});

describe("Filter 4: Asal Himpunan / Organisasi (Organization Filter)", () => {
  const mockProposals: Proposal[] = [
    { id: "PRP-001", title: "Proposal Latihan Kepemimpinan", room: "Ruangan 1", date: "2026-10-14", status: "PENDING", organization: "Himpunan Informatika" },
    { id: "PRP-002", title: "Workshop Web & AI", room: "Ruangan 2", date: "2026-10-20", status: "APPROVED", organization: "Himpunan Sistem Informasi" },
    { id: "PRP-003", title: "Malam Keakraban", room: "Lainnya", date: "2026-11-05", status: "REVISE", organization: "Himpunan Informatika" },
  ];

  test("mengembalikan semua proposal jika filter himpunan bernilai 'ALL' atau kosong", () => {
    const resultAll = filterByOrganization(mockProposals, "ALL", "Kemahasiswaan");
    const resultEmpty = filterByOrganization(mockProposals, "", "Kemahasiswaan");
    expect(resultAll).toHaveLength(3);
    expect(resultEmpty).toHaveLength(3);
  });

  test("menyaring proposal berdasarkan 'Himpunan Informatika' secara tepat untuk Kemahasiswaan", () => {
    const result = filterByOrganization(mockProposals, "Himpunan Informatika", "Kemahasiswaan");
    expect(result).toHaveLength(2);
    expect(result[0].organization).toBe("Himpunan Informatika");
    expect(result[1].organization).toBe("Himpunan Informatika");
  });

  test("menyaring proposal berdasarkan himpunan lain dengan benar untuk Kemahasiswaan", () => {
    const result = filterByOrganization(mockProposals, "Himpunan Sistem Informasi", "Kemahasiswaan");
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("PRP-002");
  });

  test("mengabaikan filter himpunan jika bukan akun Kemahasiswaan", () => {
    const resultHimpunan = filterByOrganization(mockProposals, "Himpunan Sistem Informasi", "Informatika");
    const resultAdmin = filterByOrganization(mockProposals, "Himpunan Sistem Informasi", "Admin");
    const resultGuest = filterByOrganization(mockProposals, "Himpunan Sistem Informasi");
    expect(resultHimpunan).toHaveLength(3);
    expect(resultAdmin).toHaveLength(3);
    expect(resultGuest).toHaveLength(3);
  });
});

describe("Filter 5: Rentang Tanggal / Bulan Kegiatan (Date Range Filter)", () => {
  const mockProposals: Proposal[] = [
    { id: "PRP-001", title: "Proposal Latihan Kepemimpinan", room: "Ruangan 1", date: "2026-10-14", status: "PENDING", organization: "Himpunan Informatika" },
    { id: "PRP-002", title: "Workshop Web & AI", room: "Ruangan 2", date: "2026-10-20", status: "APPROVED", organization: "Himpunan Informatika" },
    { id: "PRP-003", title: "Malam Keakraban", room: "Lainnya", date: "2026-11-05", status: "REVISE", organization: "Himpunan Informatika" },
  ];

  test("mengembalikan semua proposal jika startDate dan endDate kosong", () => {
    const result = filterByDateRange(mockProposals, "", "");
    expect(result).toHaveLength(3);
  });

  test("menyaring proposal berdasarkan rentang bulan tertentu (misal: '2026-10-01' s.d. '2026-10-31')", () => {
    const result = filterByDateRange(mockProposals, "2026-10-01", "2026-10-31");
    expect(result).toHaveLength(2);
    expect(result[0].id).toBe("PRP-001");
    expect(result[1].id).toBe("PRP-002");
  });

  test("menyaring proposal berdasarkan tanggal spesifik secara tepat", () => {
    const result = filterByDateRange(mockProposals, "2026-11-05", "2026-11-05");
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("PRP-003");
  });

  test("menyaring proposal jika hanya startDate atau endDate yang diisi", () => {
    const resultFrom = filterByDateRange(mockProposals, "2026-10-20", "");
    const resultUntil = filterByDateRange(mockProposals, "", "2026-10-20");
    expect(resultFrom).toHaveLength(2);
    expect(resultFrom.map((p) => p.id)).toEqual(["PRP-002", "PRP-003"]);
    expect(resultUntil).toHaveLength(2);
    expect(resultUntil.map((p) => p.id)).toEqual(["PRP-001", "PRP-002"]);
  });
});