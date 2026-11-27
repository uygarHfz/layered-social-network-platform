export interface PrivacyResource {
  title: string;
  description: string;
  icon: string;
  bgColor: string;
}

export const PRIVACY_RESOURCES: PrivacyResource[] = [
  {
    title: "Gizlilik Politikası",
    description:
      "Node'un tüm kullanıcılar için gizliliği temel bir hak olarak sağlama misyonu.",
    icon: "/icons/lock.png",
    bgColor: "bg-teal-400",
  },
  {
    title: "İçerik Politikası",
    description:
      "Platformdaki herkese açık içeriğe erişimi ve topluluk standartlarını yönetme rolümüz.",
    icon: "/icons/book.png",
    bgColor: "bg-lime-400",
  },
  {
    title: "Şeffaflık Raporu",
    description:
      "İçerik denetimi ve yasal talepler hakkında düzenli paylaştığımız raporlar.",
    icon: "/icons/chart.png",
    bgColor: "bg-pink-400",
  },
  {
    title: "Topluluk Kuralları",
    description:
      "Node üzerindeki her etkileşimi ve topluluğu yöneten genel kurallar.",
    icon: "/icons/rules.png",
    bgColor: "bg-teal-400",
  },
  {
    title: "Güvenlik Merkezi",
    description:
      "Platform güvenliği ve emniyeti hakkında en güncel haberler ve duyurular.",
    icon: "/icons/cursor.png",
    bgColor: "bg-pink-400",
  },
  {
    title: "Yardım Merkezi",
    description:
      "Sıkça sorulan sorular ve kullanım detayları hakkında merak ettiğiniz her şey.",
    icon: "/icons/help.png",
    bgColor: "bg-yellow-400",
  },
];
