// ==========================================
// MANAGEMENT TYPES
// ==========================================

export interface ManagementMember {
  id: string;
  name: string;
  urduName?: string;
  designation: string;
  description: string;
  icon: string;
  isActive: boolean;
  displayOrder: number;
}

// ==========================================
// MANAGEMENT PAGE DATA
// ==========================================

export const managementData = {
  hero: {
    title: "Management Committee",

    description:
      "Leadership, responsibility and commitment to education.",
  },

  overview: {
    eyebrow: "Institutional Leadership",

    title: "Our Management Committee",

    description:
      "The management committee supports the educational objectives, administration and development of MAKTAB HANFIA RAZWIA.",
  },

  responsibilities: {
    title: "Committee Responsibilities",

    description:
      "Key areas of institutional management and governance.",

    items: [
      {
        id: "education",
        title: "Educational Planning",
        description:
          "Supporting academic development and educational programs.",
        icon: "BookOpen",
      },

      {
        id: "administration",
        title: "Administration",
        description:
          "Supporting effective institutional administration.",
        icon: "ClipboardList",
      },

      {
        id: "finance",
        title: "Financial Management",
        description:
          "Supporting responsible financial planning and oversight.",
        icon: "Wallet",
      },

      {
        id: "development",
        title: "Institutional Development",
        description:
          "Supporting campus facilities and educational infrastructure.",
        icon: "Building2",
      },

      {
        id: "welfare",
        title: "Student Welfare",
        description:
          "Promoting student welfare and a supportive learning environment.",
        icon: "HandHeart",
      },

      {
        id: "community",
        title: "Community Engagement",
        description:
          "Encouraging positive relationships with parents and the community.",
        icon: "Users",
      },
    ],
  },
};

// ==========================================
// COMMITTEE MEMBERS
// Proposed roles — verify before publication
// ==========================================

export const managementMembers: ManagementMember[] = [
  {
    id: "president",
    name: "",
    urduName: "",
    designation: "President",
    description:
      "Provides overall institutional leadership and guidance.",
    icon: "Landmark",
    isActive: true,
    displayOrder: 1,
  },

  {
    id: "vice-president",
    name: "",
    urduName: "",
    designation: "Vice President",
    description:
      "Supports institutional leadership and committee coordination.",
    icon: "ShieldCheck",
    isActive: true,
    displayOrder: 2,
  },

  {
    id: "secretary",
    name: "",
    urduName: "",
    designation: "Secretary",
    description:
      "Supports administrative management and official correspondence.",
    icon: "ClipboardList",
    isActive: true,
    displayOrder: 3,
  },

  {
    id: "treasurer",
    name: "",
    urduName: "",
    designation: "Treasurer",
    description:
      "Supports financial oversight and responsible fund management.",
    icon: "Wallet",
    isActive: true,
    displayOrder: 4,
  },

  {
    id: "joint-secretary",
    name: "",
    urduName: "",
    designation: "Joint Secretary",
    description:
      "Assists administrative activities and committee coordination.",
    icon: "FileText",
    isActive: true,
    displayOrder: 5,
  },

  {
    id: "committee-member",
    name: "",
    urduName: "",
    designation: "Committee Member",
    description:
      "Supports institutional development and committee activities.",
    icon: "Users",
    isActive: true,
    displayOrder: 6,
  },
];