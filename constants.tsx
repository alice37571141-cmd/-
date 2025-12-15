import { DaySchedule, Speaker, PricingTier } from './types';
import { Lightbulb, MapPin, Video, Award, TrendingUp, Users, Target, Gamepad2, Moon, Sun, Coffee, Utensils } from 'lucide-react';
import React from 'react';

export const CAMP_INFO = {
  title: "行銷大師球",
  subtitle: "打造你的必勝提案，百分百收服市場的心！",
  organizer: "國立中興大學行銷學系",
  date: "2026 暑假 (詳見粉專)",
  location: "國立中興大學社管大樓",
  ctaLink: "https://docs.google.com/forms/d/e/1FAIpQLSdrKp4cAtwDvGMNwaFLHFfXJjLsPfcBZDxJkS5yjs8NBNtv9A/viewform?usp=header",
  social: {
    fb: "https://www.facebook.com/NCHUmarketingcamp/?locale=zh_TW",
    ig: "https://www.instagram.com/nchumktcamp/"
  }
};

export const SCHEDULE: DaySchedule[] = [
  {
    day: "DAY 1",
    title: "行銷資料科學",
    theme: "",
    items: [
      { time: "", activity: "破冰遊戲", type: "activity", icon: <Users className="w-4 h-4" /> },
      { time: "", activity: "行銷系大哉問", type: "activity", icon: <Target className="w-4 h-4" /> },
      { time: "午間", activity: "吃飯 + 午休", type: "meal", icon: <Utensils className="w-4 h-4" /> },
      { time: "", activity: "行銷資料科學", description: "吳家齊 老師", type: "course", icon: <TrendingUp className="w-4 h-4" /> },
      { time: "", activity: "校園任務", type: "activity", icon: <MapPin className="w-4 h-4" /> },
      { time: "晚間", activity: "晚餐", type: "meal", icon: <Utensils className="w-4 h-4" /> },
      { time: "", activity: "賭場", type: "activity", icon: <Gamepad2 className="w-4 h-4" /> },
    ]
  },
  {
    day: "DAY 2",
    title: "企業參訪 & 夜市",
    theme: "",
    items: [
      { time: "早晨", activity: "早操 / 早餐", type: "meal", icon: <Sun className="w-4 h-4" /> },
      { time: "", activity: "品牌管理", description: "黃文仙 老師", type: "course", icon: <Award className="w-4 h-4" /> },
      { time: "午間", activity: "吃飯 + 午休", type: "meal", icon: <Utensils className="w-4 h-4" /> },
      { time: "", activity: "企業參訪", description: "春水堂(大墩店)", type: "course", icon: <Coffee className="w-4 h-4" /> },
      { time: "晚間", activity: "忠孝夜市", description: "晚餐 + 小任務", type: "activity", icon: <Moon className="w-4 h-4" /> },
    ]
  },
  {
    day: "DAY 3",
    title: "RPG & 廣告拍攝",
    theme: "",
    items: [
      { time: "早晨", activity: "早操 / 早餐", type: "meal", icon: <Sun className="w-4 h-4" /> },
      { time: "", activity: "RPG", description: "被封印的行銷六神", type: "course", icon: <Gamepad2 className="w-4 h-4" /> },
      { time: "午間", activity: "吃飯 + 午休", type: "meal", icon: <Utensils className="w-4 h-4" /> },
      { time: "", activity: "廣告拍攝", type: "course", icon: <Video className="w-4 h-4" /> },
      { time: "", activity: "職涯分享", description: "曾子安 學長", type: "course", icon: <Target className="w-4 h-4" /> },
      { time: "晚間", activity: "晚餐", type: "meal", icon: <Utensils className="w-4 h-4" /> },
      { time: "", activity: "晚會", type: "activity", icon: <Users className="w-4 h-4" /> },
    ]
  },
  {
    day: "DAY 4",
    title: "提案競賽",
    theme: "",
    items: [
      { time: "早晨", activity: "早操 / 早餐", type: "meal", icon: <Sun className="w-4 h-4" /> },
      { time: "", activity: "水大地", type: "activity", icon: <Users className="w-4 h-4" /> },
      { time: "午間", activity: "吃飯 + 午休", type: "meal", icon: <Utensils className="w-4 h-4" /> },
      { time: "", activity: "提案競賽", type: "course", icon: <Lightbulb className="w-4 h-4" /> },
      { time: "結業", activity: "閉幕式", type: "activity", icon: <Award className="w-4 h-4" /> },
    ]
  }
];

export const SPEAKERS: Speaker[] = [
  {
    name: "吳家齊",
    title: "助理教授",
    role: "行銷資料科學講師",
    description: "教你把消費者的潛意識，畫成看得見的地圖。告別直覺通靈，建構「數據驅動」的決策大腦！掌握最新 VIBE CODING，用「日常對話」就能指揮 AI 寫程式。",
    expertise: ["資料探勘", "機器學習", "商業智慧", "社群網絡分析"],
    imagePlaceholder: "https://marketing.nchu.edu.tw/images/marketing_dept/introduction/teachers/arthur.png" 
  },
  {
    name: "黃文仙",
    title: "教授",
    role: "品牌管理講師",
    description: "行銷戰場不在產品本身的功能，而在消費者的腦中！揭開「知覺行銷」秘密，教你利用感官與故事，操控消費者心中的價值天秤。",
    expertise: ["消費者情緒與行為", "廣告與促銷", "服務業行銷"],
    imagePlaceholder: "https://marketing.nchu.edu.tw/images/marketing_dept/introduction/teachers/whh.png"
  },
  {
    name: "曾子安",
    title: "系友學長",
    role: "職涯分享講師",
    description: "現任自由工作者/行銷專案執行。曾任奧美及在地創生團隊「島內散步」產品企劃。將分享如何運用「人生設計」思維，將看似混亂的嘗試，編織成獨一無二的職涯地圖。",
    expertise: ["奧美廣告經歷", "ATCC 全國季軍", "TED TALK 演講冠軍"],
    imagePlaceholder: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTC0KmIk5BEZ8BqA9HZI5SrugyKCRGGrYEGMA&s"
  }
];

export const PRICING: PricingTier[] = [
  {
    title: "一般報名",
    price: 7000,
    features: [
      "四天三夜完整食宿",
      "大師級講師課程",
      "春水堂實地參訪",
      "營隊專屬紀念T恤"
    ],
    recommended: false
  },
  {
    title: "早鳥 / 團報優惠",
    price: 6650,
    originalPrice: 7000,
    features: [
      "包含所有一般報名福利",
      "現省 $350 元",
      "需於指定日期前報名",
      "或三人以上團體報名"
    ],
    recommended: true
  }
];