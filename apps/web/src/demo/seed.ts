import type { DemoState, DemoUser } from "./types";

// Pexels IDs are shared with the demo build so cards and detail pages use the same photo.
import { photoUrl } from "./photos";

export const categories = [
  { CategoryID: 1, CategoryName: "Electronics", NameAr: "إلكترونيات", Image: photoUrl(633409) },
  { CategoryID: 2, CategoryName: "Phones", NameAr: "هواتف", Image: photoUrl(14486282) },
  { CategoryID: 3, CategoryName: "Furniture", NameAr: "أثاث", Image: photoUrl(18470963) },
  { CategoryID: 4, CategoryName: "Sports", NameAr: "رياضة", Image: photoUrl(9519543) },
  { CategoryID: 5, CategoryName: "Books", NameAr: "كتب", Image: photoUrl(1094761) },
  { CategoryID: 6, CategoryName: "Cameras", NameAr: "كاميرات", Image: photoUrl(788817) },
  { CategoryID: 7, CategoryName: "Watches", NameAr: "ساعات", Image: photoUrl(16739804) },
  { CategoryID: 8, CategoryName: "Fashion", NameAr: "أزياء", Image: photoUrl(2249249) },
  { CategoryID: 9, CategoryName: "Musical Instruments", NameAr: "آلات موسيقية", Image: photoUrl(3774606) },
  { CategoryID: 10, CategoryName: "Gaming", NameAr: "ألعاب الفيديو", Image: photoUrl(4317157) },
  { CategoryID: 11, CategoryName: "Kitchen", NameAr: "مستلزمات المطبخ", Image: photoUrl(9475353) },
  { CategoryID: 12, CategoryName: "Garden", NameAr: "حديقة ونباتات", Image: photoUrl(6231726) },
  { CategoryID: 13, CategoryName: "Vehicles", NameAr: "مركبات", Image: photoUrl(9799759) },
  { CategoryID: 14, CategoryName: "Bags", NameAr: "حقائب", Image: photoUrl(4004224) },
  { CategoryID: 15, CategoryName: "Audio", NameAr: "صوتيات", Image: photoUrl(8420319) },
];
export const cities = [
  { CityId: 1, CityName: "Amman", CityNameAr: "عمّان" },
  { CityId: 2, CityName: "Irbid", CityNameAr: "إربد" },
  { CityId: 3, CityName: "Zarqa", CityNameAr: "الزرقاء" },
];
export const areas = [
  { AreaId: 1, CityId: 1, AreaName: "Khalda", AreaNameAr: "خلدا" },
  { AreaId: 2, CityId: 2, AreaName: "University Street", AreaNameAr: "شارع الجامعة" },
  { AreaId: 3, CityId: 3, AreaName: "New Zarqa", AreaNameAr: "الزرقاء الجديدة" },
];
const catalog: [string, number, number, number][] = [
  ["MacBook Air · silver", 340, 1, 12985958],
  ["iPhone · 128GB", 245, 2, 9867098],
  ["Wooden dining chair", 35, 3, 3983719],
  ["City bicycle", 95, 4, 6037720],
  ["Weekend reading collection", 18, 5, 16055219],
  ["Digital camera with lens", 285, 6, 17806348],
  ["Laptop for university", 230, 1, 20432916],
  ["iPhone 12 · 64GB", 175, 2, 12794493],
  ["Reading chair", 55, 3, 4682065],
  ["Outdoor basketball", 14, 4, 9540241],
  ["Classic novels", 22, 5, 33866461],
  ["Vintage film camera", 115, 6, 5205326],
  ["Mechanical keyboard", 42, 1, 671629],
  ["Samsung Galaxy · white", 155, 2, 13302159],
  ["Living room coffee table", 65, 3, 16220869],
  ["Dumbbells · pair", 28, 4, 669580],
  ["Paperback reading set", 15, 5, 4855324],
  ["Camera lens", 120, 6, 16345793],
  ["Desktop monitor", 85, 1, 19053211],
  ["iPhone 13", 215, 2, 15458049],
  ["Desk lamp", 16, 3, 6926839],
  ["Tennis racket and balls", 32, 4, 18050259],
  ["Book club collection", 25, 5, 6561514],
  ["Camera tripod", 35, 6, 2428823],
  ["Silver iPad", 135, 1, 545057],
  ["Blue iPhone 11", 145, 2, 11237832],
  ["Wooden stool", 24, 3, 3236265],
  ["Training football", 12, 4, 11990039],
  ["Vintage book collection", 12, 5, 14351842],
  ["Compact digital camera", 165, 6, 20494414],
  ["Leather strap watch", 38, 7, 7474362],
  ["White sneakers · EU 42", 30, 8, 2287937],
  ["Acoustic guitar", 85, 9, 2021348],
  ["Xbox controller", 26, 10, 4298306],
  ["White ceramic mug", 4, 11, 4264049],
  ["Indoor plant with ceramic pot", 9, 12, 1084188],
  ["Used sedan", 6900, 13, 12681057],
  ["Leather backpack", 32, 14, 3155047],
  ["Over-ear headphones", 45, 15, 12877816],
  ["Silver wristwatch", 55, 7, 6166173],
  ["Denim jacket · medium", 18, 8, 8463179],
  ["Electric piano keyboard", 180, 9, 9507980],
  ["PlayStation console", 145, 10, 4219884],
  ["French press coffee maker", 14, 11, 8549520],
  ["Terracotta pots", 8, 12, 5780844],
  ["Family SUV", 12500, 13, 17004869],
  ["Brown leather crossbody bag", 25, 14, 27204286],
  ["Bluetooth speaker", 40, 15, 5511714],
];

export function createSeed(): DemoState {
  const now = Date.now();
  const names = [["Lina", "Buyer"], ["Omar", "Seller"], ["Dana", "Admin"], ["Noor", "Seller"], ["Sami", "Seller"]];
  const users: DemoUser[] = names.map(([first, last], i) => ({
    Id: i + 1, UserID: i + 1, FirstName: first, LastName: last,
    Email: `${["buyer", "seller", "admin", "noor", "sami"][i]}@demo.example`,
    Phone: `+96200000000${i + 1}`, City: cities[i % 3].CityName, Area: areas[i % 3].AreaName,
    CityId: i % 3 + 1, AreaId: i % 3 + 1,
    Bio: "Fictional demo account. Exploring local finds and giving useful things a second home.",
    Avatar: "", JoinedDate: new Date(now - 90 * 86400000).toISOString(),
    RoleID: i === 2 ? 1 : 2, RoleName: i === 2 ? "Admin" : "User",
    HasAdminAccess: i === 2, Status: 1, IsDeleted: false,
  }));
  const posts = catalog.map(([name, price, categoryId, image], i) => {
    const owner = users[[1, 3, 4][i % 3]];
    return {
      id: String(i + 1), name, price, categoryId: String(categoryId),
      category: categories[categoryId - 1].CategoryName,
      location: owner.City, locationAr: cities[owner.CityId - 1].CityNameAr,
      area: owner.Area, areaAr: areas[owner.AreaId - 1].AreaNameAr,
      seller: `${owner.FirstName} ${owner.LastName}`, sellerId: String(owner.Id),
      image: photoUrl(image), images: [photoUrl(image)],
      description: `${name}. Well cared for and ready for a new home. Collection in ${owner.City}. This is a fictional sample listing; the photo is illustrative.\nإعلان تجريبي ببيانات وصورة توضيحية، وليس عرضاً حقيقياً للبيع.`,
      createdAt: new Date(now - i * 3600000).toISOString(),
      views: 20 + i * 7, status: i === 29 ? "SOLD" as const : "ACTIVE" as const,
    };
  });
  return {
    version: 1, catalogVersion: 2, nextId: 100, session: null, users, posts,
    favorites: { "1": ["1", "3"], "2": ["2"] },
    messages: [{ messageId: 1, senderId: 2, receiverId: 1, conversationId: 12, postId: 1,
      content: "Welcome! This is a sample conversation. Try sending a message to see a simulated reply.",
      timestamp: new Date(now - 3600000).toISOString(), isRead: false }],
    notifications: [{ notificationId: 1, ownerId: 1, notificationType: "MESSAGE", title: "A message from Omar",
      body: "Explore your sample conversation.", senderUserId: 2, conversationId: 12, routeUrl: "/chat",
      isRead: false, createdAt: new Date(now - 3600000).toISOString() }],
    reviews: [2, 4, 5].map((id, i) => ({ ReviewID: i + 1, ReviewerID: 1, ReviewerName: "Lina Buyer",
      ReviewedUserID: id, Rating: i === 1 ? 4 : 5, Comment: "Sample review: friendly communication and an item as described.",
      Timestamp: new Date(now - 86400000).toISOString() })),
    comments: [], audit: [],
    reports: [{ reportID: 1, reportType: "LISTING", targetID: 6, targetLabel: posts[5].name,
      reason: "MISLEADING", description: "Sample report for practicing moderation.", imageUrl: null,
      reporterUserID: 1, reporterName: "Lina Buyer", reporterEmail: users[0].Email,
      targetUserID: 5, targetUserName: "Sami Seller", targetUserStatus: 1, targetUserSuspendedUntil: null,
      status: 0, statusLabel: "Pending", resolvedByUserID: null, resolvedByName: null,
      resolutionNotes: null, createdAt: new Date(now).toISOString(), resolvedAt: null }],
  };
}
