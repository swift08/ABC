import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

// Import Bridal Makeup images
import bridal1 from "@/assets/bridal makeup 1.jpg";
import bridal2 from "@/assets/bridal makeup 2.jpg";
import bridal3 from "@/assets/bridal makeup 3.jpg";
import bridal4 from "@/assets/bridal makeup 4.jpg";
import bridal5 from "@/assets/bridal makeup5.jpg";
import bridal6 from "@/assets/bridal makeup 6.jpg";
import bridal7 from "@/assets/bridal makeup 7.jpg";
import bridal8 from "@/assets/bridal makeup 8.jpg";
import bridal9 from "@/assets/bridal makeup  9.jpg";
import bridal10 from "@/assets/bridal makeup 10.jpg";
import bridal11 from "@/assets/bridal makeup 11.jpg";
import bridal12 from "@/assets/bridal makeup 12.jpg";
import bridal13 from "@/assets/bridal makeup 13.jpg";
import bridal14 from "@/assets/bridal makeup 14.jpg";
import bridal15 from "@/assets/bridal makeup 15.jpg";
import bridal16 from "@/assets/bridal makeup 16.jpg";
import bridal17 from "@/assets/bridal makeup 17.jpg";
import bridal18 from "@/assets/bridal makeup 18.jpg";
import bridal19 from "@/assets/bridal makeup 19.jpg";
import bridal20 from "@/assets/bridal makeup 20.jpg";
import bridal21 from "@/assets/bridal makeup 21.jpg";
import bridal22 from "@/assets/bridal makeup 22.jpg";
import bridal23 from "@/assets/bridal makeup 23.jpg";
import bridal24 from "@/assets/bridal makeup 24.jpg";
import bridal25 from "@/assets/bridal makeup  25.jpg";
import bridal26 from "@/assets/bridal makeup 26.jpg";
import bridal27 from "@/assets/bridal makeup 27.jpg";
import bridal28 from "@/assets/bridal makeup 28.jpg";
import bridal29 from "@/assets/bridal makeup 29.jpg";
import bridal30 from "@/assets/bridal makeup 30.jpg";
import bridal31 from "@/assets/bridal makeup 31.jpg";
import bridal32 from "@/assets/bridal makeup 32.jpg";
import bridal33 from "@/assets/bridal makeup 33.jpg";
import bridal34 from "@/assets/bridal makeup 34.jpg";
import bridal35 from "@/assets/bridal makeup 35.jpg";
import bridalAnother1 from "@/assets/bridal another 1.jpg";
import bridalAnother2 from "@/assets/bridal another 2.jpg";
import bridalAnother3 from "@/assets/bridal another 3.jpg";

// Import Party Makeup images
import party1 from "@/assets/party makeup 1.jpg";
import updatedParty1 from "@/assets/updated party 1.jpg";
import updatedParty2 from "@/assets/updated party 2.jpg";
import updatedParty3 from "@/assets/updated party 3.jpg";
import partyEvening1 from "@/assets/Party Makeup or Evening Makeup 1.jpg";
import partyEvening2 from "@/assets/Party Makeup or Evening Makeup 2.jpg";
import partyEvening3 from "@/assets/Party Makeup or Evening Makeup 3.jpg";
import partyEvening4 from "@/assets/Party Makeup or Evening Makeup 4.jpg";
import partyEvening5 from "@/assets/Party Makeup or Evening Makeup 5.jpg";
import partyEvening6 from "@/assets/Party Makeup or Evening Makeup 6.jpg";
import partyEvening7 from "@/assets/Party Makeup or Evening Makeup 7.jpg";
import partyEvening8 from "@/assets/Party Makeup or Evening Makeup 8.jpg";
import partyEvening9 from "@/assets/Party Makeup or Evening Makeup 9.jpg";
import partyEvening10 from "@/assets/Party Makeup or Evening Makeup 10.jpg";
import partyEvening11 from "@/assets/Party Makeup or Evening Makeup 11.jpg";
import partyEvening12 from "@/assets/Party Makeup or Evening Makeup 12.jpg";
import partyEvening13 from "@/assets/Party Makeup or Evening Makeup 13.jpg";

// Import Hairstyling & Draping images
import hairDraping1 from "@/assets/HAIRSTYLING DRAPING 1.jpg";
import hairDraping2 from "@/assets/HAIRSTYLING & DRAPING 2.jpg";
import hairDraping3 from "@/assets/HAIRSTYLING & DRAPING 3.jpg";
import hairDraping4 from "@/assets/HAIRSTYLING & DRAPING 4.jpg";
import hairDraping5 from "@/assets/HAIRSTYLING & DRAPING 5.jpg";
import hairDraping6 from "@/assets/HAIRSTYLING & DRAPING 6.jpg";
import hairDraping7 from "@/assets/HAIRSTYLING & DRAPING 7.jpg";
import hairDraping8 from "@/assets/HAIRSTYLING & DRAPING 8.jpg";
import hairDraping9 from "@/assets/HAIRSTYLING & DRAPING 9.jpg";
import hairDraping10 from "@/assets/HAIRSTYLING & DRAPING 10.jpg";
import hairDraping11 from "@/assets/HAIRSTYLING & DRAPING 11.jpg";
import hairDraping12 from "@/assets/HAIRSTYLING & DRAPING 12.jpg";
import hairDraping13 from "@/assets/HAIRSTYLING & DRAPING 13.jpg";
import hairAnother1 from "@/assets/hair another 1.jpg";
import hairAnother2 from "@/assets/hair another 2.jpg";
import hairAnother3 from "@/assets/hair another 3.jpg";
import hairAnother4 from "@/assets/hair another 4.jpg";
import hairAnother5 from "@/assets/hair another 5.jpg";
import hairAnother6 from "@/assets/hair another 6.jpg";

// Import Mythology Makeup images
import mythology1 from "@/assets/Devotional makeup 1.jpg";
import mythology2 from "@/assets/Devotional makeup 2.jpg";
import mythology3 from "@/assets/Devotional makeup 3.jpg";
import mythology4 from "@/assets/Devotional makeup 4.jpg";
import mythology5 from "@/assets/Devotional makeup 5.jpg";
import mythology6 from "@/assets/Devotional makeup 6.jpg";
import mythology7 from "@/assets/Devotional makeup 7.jpg";
import mythology8 from "@/assets/Devotional makeup 8.jpg";
import mythology9 from "@/assets/devotional makeup 9.jpg";
import mythology10 from "@/assets/Devotional makeup 10.jpg";
import mythology11 from "@/assets/Devotional makeup 11.jpg";
import mythology12 from "@/assets/Devotional makeup 12.jpg";
import mythology13 from "@/assets/Devotional makeup 13.jpg";
import mythology14 from "@/assets/Devotional makeup 14.jpg";

// Import Halloween Makeup images
import halloween1 from "@/assets/hallowen makeup 1.jpg";
import halloween2 from "@/assets/hallowen 2 (2).jpg";
import halloween3 from "@/assets/hallowen 3.jpg";
import halloween4 from "@/assets/hallowen 4.jpg";
import halloween5 from "@/assets/hallowen 5.jpg";
import halloween6 from "@/assets/hallowen 6.jpg";
import halloween7 from "@/assets/hallowen 7.jpg";
import halloween8 from "@/assets/hallowen 8.jpg";
import halloween9 from "@/assets/hallowen 9.jpg";

// Import Eye Fashion Makeup images
import eyeFashion1 from "@/assets/eye fashion makeup 1.jpg";
import eyeFashion2 from "@/assets/eye fashion makeup 2.jpg";
import eyeFashion3 from "@/assets/eye fashion makeup 3.jpg";
import eyeFashion4 from "@/assets/eye fashion makeup 4.jpg";
import eyeFashion5 from "@/assets/eye fashion makeup 5.jpg";
import eyeFashion6 from "@/assets/eye fashion makeup 6.jpg";
import eyeFashion7 from "@/assets/eye fashion makeup 7.jpg";

// Import Fashion & Runway Looks images
import fr1 from "@/assets/Fashion & Runway Looks/IMG-20251103-WA0004.jpg";
import fr2 from "@/assets/Fashion & Runway Looks/IMG-20251103-WA0005.jpg";
import fr3 from "@/assets/Fashion & Runway Looks/IMG-20251103-WA0006.jpg";
import fr4 from "@/assets/Fashion & Runway Looks/IMG-20251103-WA0007.jpg";
import fr5 from "@/assets/Fashion & Runway Looks/IMG-20251103-WA0008.jpg";
import fr6 from "@/assets/Fashion & Runway Looks/IMG-20251103-WA0009.jpg";
import fr7 from "@/assets/Fashion & Runway Looks/IMG-20251103-WA0010.jpg";
import fr8 from "@/assets/Fashion & Runway Looks/IMG-20251103-WA0011.jpg";
import fr9 from "@/assets/Fashion & Runway Looks/IMG-20251103-WA0012.jpg";
import fr10 from "@/assets/Fashion & Runway Looks/IMG-20251103-WA0013.jpg";
import fr11 from "@/assets/Fashion & Runway Looks/IMG-20251103-WA0014.jpg";
import fr12 from "@/assets/Fashion & Runway Looks/IMG-20251103-WA0015.jpg";
import fr13 from "@/assets/Fashion & Runway Looks/IMG-20251103-WA0016.jpg";
import fr14 from "@/assets/Fashion & Runway Looks/IMG-20251103-WA0017.jpg";
import fr15 from "@/assets/Fashion & Runway Looks/IMG-20251103-WA0018.jpg";
import fr16 from "@/assets/Fashion & Runway Looks/IMG-20251103-WA0019.jpg";
import fr17 from "@/assets/Fashion & Runway Looks/IMG-20251103-WA0020.jpg";
import fr18 from "@/assets/Fashion & Runway Looks/IMG-20251103-WA0022.jpg";
import fr19 from "@/assets/Fashion & Runway Looks/IMG-20251103-WA0026.jpg";
import fr20 from "@/assets/Fashion & Runway Looks/IMG-20251103-WA0027.jpg";
import fr21 from "@/assets/Fashion & Runway Looks/IMG-20251103-WA0028.jpg";
import fr22 from "@/assets/Fashion & Runway Looks/IMG-20251103-WA0029.jpg";
import fr23 from "@/assets/Fashion & Runway Looks/IMG-20251103-WA0030.jpg";
import fr24 from "@/assets/Fashion & Runway Looks/IMG-20251103-WA0031.jpg";


interface PortfolioItem {
  id: string;
  image: string;
  title: string;
  category: string;
  filename: string;
}

// Auto-segregation function based on filename patterns
const categorizeImage = (filename: string, title: string): string => {
  const lowerFilename = filename.toLowerCase();
  const lowerTitle = title.toLowerCase();
  
  // Fashion & Runway indicators
  if (
    lowerFilename.includes('runway') ||
    lowerTitle.includes('runway') ||
    lowerTitle.includes('fashion & runway')
  ) {
    return "fashion-runway";
  }
  
  // Bridal indicators
  if (
    lowerFilename.includes('bridal makeup') ||
    lowerTitle.includes('bridal') ||
    lowerTitle.includes('wedding')
  ) {
    return "bridal";
  }
  
  // Mythology Makeup indicators
  if (
    lowerFilename.includes('devotional makeup') ||
    lowerFilename.includes('mythology makeup') ||
    lowerTitle.includes('devotional') ||
    lowerTitle.includes('mythology')
  ) {
    return "mythology";
  }
  
  // Halloween Makeup indicators
  if (
    lowerFilename.includes('hallowen') ||
    lowerTitle.includes('halloween')
  ) {
    return "halloween";
  }
  
  // HD & Airbrush makeup indicators (formerly Eye Fashion Makeup)
  if (
    lowerFilename.includes('eye fashion makeup') ||
    lowerTitle.includes('eye fashion') ||
    lowerTitle.includes('fashion makeup') ||
    lowerTitle.includes('airbrush') ||
    lowerTitle.includes('air brush') ||
    lowerTitle.includes('hd makeup')
  ) {
    return "eye-fashion";
  }
  
  // Party indicators
  if (
    lowerFilename.includes('party makeup') ||
    lowerFilename.includes('evening makeup') ||
    lowerTitle.includes('party') ||
    lowerTitle.includes('evening') ||
    lowerTitle.includes('event')
  ) {
    return "party";
  }
  
  // Hair styling indicators
  if (
    lowerFilename.includes('hairstyling') ||
    lowerFilename.includes('draping') ||
    lowerTitle.includes('hair') ||
    lowerTitle.includes('styling') ||
    lowerTitle.includes('draping')
  ) {
    return "hair";
  }
  
  // Default to party for unknown
  return "party";
};

// Create portfolio items with auto-categorization
const createPortfolioItem = (
  id: string,
  image: string,
  title: string,
  filename: string
): PortfolioItem => {
  return {
    id,
    image,
    title,
    category: categorizeImage(filename, title),
    filename,
  };
};

// Portfolio items with auto-segregation
const portfolioItems: PortfolioItem[] = [
  // Bridal Makeup
  createPortfolioItem("1", bridal1, "Bridal Makeup Look 1", "bridal makeup 1.jpg"),
  createPortfolioItem("2", bridal2, "Bridal Makeup Look 2", "bridal makeup 2.jpg"),
  createPortfolioItem("3", bridal3, "Bridal Makeup Look 3", "bridal makeup 3.jpg"),
  createPortfolioItem("4", bridal4, "Bridal Makeup Look 4", "bridal makeup 4.jpg"),
  createPortfolioItem("5", bridal5, "Bridal Makeup Look 5", "bridal makeup5.jpg"),
  createPortfolioItem("6", bridal6, "Bridal Makeup Look 6", "bridal makeup 6.jpg"),
  createPortfolioItem("7", bridal7, "Bridal Makeup Look 7", "bridal makeup 7.jpg"),
  createPortfolioItem("8", bridal8, "Bridal Makeup Look 8", "bridal makeup 8.jpg"),
  createPortfolioItem("9", bridal9, "Bridal Makeup Look 9", "bridal makeup  9.jpg"),
  createPortfolioItem("10", bridal10, "Bridal Makeup Look 10", "bridal makeup 10.jpg"),
  createPortfolioItem("11", bridal11, "Bridal Makeup Look 11", "bridal makeup 11.jpg"),
  createPortfolioItem("12", bridal12, "Bridal Makeup Look 12", "bridal makeup 12.jpg"),
  createPortfolioItem("13", bridal13, "Bridal Makeup Look 13", "bridal makeup 13.jpg"),
  createPortfolioItem("14", bridal14, "Bridal Makeup Look 14", "bridal makeup 14.jpg"),
  createPortfolioItem("15", bridal15, "Bridal Makeup Look 15", "bridal makeup 15.jpg"),
  createPortfolioItem("16", bridal16, "Bridal Makeup Look 16", "bridal makeup 16.jpg"),
  createPortfolioItem("17", bridal17, "Bridal Makeup Look 17", "bridal makeup 17.jpg"),
  createPortfolioItem("18", bridal18, "Bridal Makeup Look 18", "bridal makeup 18.jpg"),
  createPortfolioItem("19", bridal19, "Bridal Makeup Look 19", "bridal makeup 19.jpg"),
  createPortfolioItem("20", bridal20, "Bridal Makeup Look 20", "bridal makeup 20.jpg"),
  createPortfolioItem("21", bridal21, "Bridal Makeup Look 21", "bridal makeup 21.jpg"),
  createPortfolioItem("22", bridal22, "Bridal Makeup Look 22", "bridal makeup 22.jpg"),
  createPortfolioItem("23", bridal23, "Bridal Makeup Look 23", "bridal makeup 23.jpg"),
  createPortfolioItem("24", bridal24, "Bridal Makeup Look 24", "bridal makeup 24.jpg"),
  createPortfolioItem("25", bridal25, "Bridal Makeup Look 25", "bridal makeup  25.jpg"),
  createPortfolioItem("26", bridal26, "Bridal Makeup Look 26", "bridal makeup 26.jpg"),
  createPortfolioItem("27", bridal27, "Bridal Makeup Look 27", "bridal makeup 27.jpg"),
  createPortfolioItem("28", bridal28, "Bridal Makeup Look 28", "bridal makeup 28.jpg"),
  createPortfolioItem("29", bridal29, "Bridal Makeup Look 29", "bridal makeup 29.jpg"),
  createPortfolioItem("30", bridal30, "Bridal Makeup Look 30", "bridal makeup 30.jpg"),
  createPortfolioItem("31", bridal31, "Bridal Makeup Look 31", "bridal makeup 31.jpg"),
  createPortfolioItem("32", bridal32, "Bridal Makeup Look 32", "bridal makeup 32.jpg"),
  createPortfolioItem("33", bridal33, "Bridal Makeup Look 33", "bridal makeup 33.jpg"),
  createPortfolioItem("34", bridal34, "Bridal Makeup Look 34", "bridal makeup 34.jpg"),
  createPortfolioItem("35", bridal35, "Bridal Makeup Look 35", "bridal makeup 35.jpg"),
  
  // Party Makeup
  createPortfolioItem("36", updatedParty1, "Party Makeup Look 1", "updated party 1.jpg"),
  createPortfolioItem("37", updatedParty2, "Party Makeup Look 2", "updated party 2.jpg"),
  createPortfolioItem("38", updatedParty3, "Party Makeup Look 3", "updated party 3.jpg"),
  createPortfolioItem("39", partyEvening3, "Party Makeup or Evening Makeup 3", "Party Makeup or Evening Makeup 3.jpg"),
  createPortfolioItem("40", partyEvening4, "Party Makeup or Evening Makeup 4", "Party Makeup or Evening Makeup 4.jpg"),
  createPortfolioItem("41", partyEvening5, "Party Makeup or Evening Makeup 5", "Party Makeup or Evening Makeup 5.jpg"),
  createPortfolioItem("42", partyEvening6, "Party Makeup or Evening Makeup 6", "Party Makeup or Evening Makeup 6.jpg"),
  createPortfolioItem("43", partyEvening7, "Party Makeup or Evening Makeup 7", "Party Makeup or Evening Makeup 7.jpg"),
  createPortfolioItem("44", partyEvening8, "Party Makeup or Evening Makeup 8", "Party Makeup or Evening Makeup 8.jpg"),
  createPortfolioItem("45", partyEvening9, "Party Makeup or Evening Makeup 9", "Party Makeup or Evening Makeup 9.jpg"),
  createPortfolioItem("46", partyEvening10, "Party Makeup or Evening Makeup 10", "Party Makeup or Evening Makeup 10.jpg"),
  createPortfolioItem("47", partyEvening11, "Party Makeup or Evening Makeup 11", "Party Makeup or Evening Makeup 11.jpg"),
  createPortfolioItem("48", partyEvening12, "Party Makeup or Evening Makeup 12", "Party Makeup or Evening Makeup 12.jpg"),
  createPortfolioItem("49", partyEvening13, "Party Makeup or Evening Makeup 13", "Party Makeup or Evening Makeup 13.jpg"),
  
  // Mythology Makeup
  createPortfolioItem("50", mythology1, "Mythology Makeup 1", "Devotional makeup 1.jpg"),
  createPortfolioItem("51", mythology2, "Mythology Makeup 2", "Devotional makeup 2.jpg"),
  createPortfolioItem("52", mythology3, "Mythology Makeup 3", "Devotional makeup 3.jpg"),
  createPortfolioItem("53", mythology4, "Mythology Makeup 4", "Devotional makeup 4.jpg"),
  createPortfolioItem("54", mythology5, "Mythology Makeup 5", "Devotional makeup 5.jpg"),
  createPortfolioItem("55", mythology6, "Mythology Makeup 6", "Devotional makeup 6.jpg"),
  createPortfolioItem("56", mythology7, "Mythology Makeup 7", "Devotional makeup 7.jpg"),
  createPortfolioItem("57", mythology8, "Mythology Makeup 8", "Devotional makeup 8.jpg"),
  createPortfolioItem("58", mythology9, "Mythology Makeup 9", "devotional makeup 9.jpg"),
  createPortfolioItem("59", mythology10, "Mythology Makeup 10", "Devotional makeup 10.jpg"),
  createPortfolioItem("60", mythology11, "Mythology Makeup 11", "Devotional makeup 11.jpg"),
  createPortfolioItem("61", mythology12, "Mythology Makeup 12", "Devotional makeup 12.jpg"),
  createPortfolioItem("62", mythology13, "Mythology Makeup 13", "Devotional makeup 13.jpg"),
  createPortfolioItem("63", mythology14, "Mythology Makeup 14", "Devotional makeup 14.jpg"),
  
  // Halloween Makeup
  createPortfolioItem("64", halloween1, "Halloween Makeup 1", "hallowen makeup 1.jpg"),
  createPortfolioItem("65", halloween2, "Halloween Makeup 2", "hallowen 2 (2).jpg"),
  createPortfolioItem("66", halloween3, "Halloween Makeup 3", "hallowen 3.jpg"),
  createPortfolioItem("67", halloween4, "Halloween Makeup 4", "hallowen 4.jpg"),
  createPortfolioItem("68", halloween5, "Halloween Makeup 5", "hallowen 5.jpg"),
  createPortfolioItem("69", halloween6, "Halloween Makeup 6", "hallowen 6.jpg"),
  createPortfolioItem("70", halloween7, "Halloween Makeup 7", "hallowen 7.jpg"),
  createPortfolioItem("71", halloween8, "Halloween Makeup 8", "hallowen 8.jpg"),
  createPortfolioItem("72", halloween9, "Halloween Makeup 9", "hallowen 9.jpg"),
  
  // HD & Airbrush Makeup
  createPortfolioItem("73", eyeFashion1, "HD & Airbrush Makeup 1", "eye fashion makeup 1.jpg"),
  createPortfolioItem("74", eyeFashion2, "HD & Airbrush Makeup 2", "eye fashion makeup 2.jpg"),
  createPortfolioItem("75", eyeFashion3, "HD & Airbrush Makeup 3", "eye fashion makeup 3.jpg"),
  createPortfolioItem("76", eyeFashion4, "HD & Airbrush Makeup 4", "eye fashion makeup 4.jpg"),
  createPortfolioItem("77", eyeFashion5, "HD & Airbrush Makeup 5", "eye fashion makeup 5.jpg"),
  createPortfolioItem("78", eyeFashion6, "HD & Airbrush Makeup 6", "eye fashion makeup 6.jpg"),
  createPortfolioItem("79", eyeFashion7, "HD & Airbrush Makeup 7", "eye fashion makeup 7.jpg"),
  
  // Hairstyling & Draping
  createPortfolioItem("80", hairDraping1, "Hairstyling & Draping 1", "HAIRSTYLING DRAPING 1.jpg"),
  createPortfolioItem("81", hairDraping2, "Hairstyling & Draping 2", "HAIRSTYLING & DRAPING 2.jpg"),
  createPortfolioItem("82", hairDraping3, "Hairstyling & Draping 3", "HAIRSTYLING & DRAPING 3.jpg"),
  createPortfolioItem("83", hairDraping4, "Hairstyling & Draping 4", "HAIRSTYLING & DRAPING 4.jpg"),
  createPortfolioItem("84", hairDraping5, "Hairstyling & Draping 5", "HAIRSTYLING & DRAPING 5.jpg"),
  createPortfolioItem("85", hairDraping6, "Hairstyling & Draping 6", "HAIRSTYLING & DRAPING 6.jpg"),
  createPortfolioItem("86", hairDraping7, "Hairstyling & Draping 7", "HAIRSTYLING & DRAPING 7.jpg"),
  createPortfolioItem("87", hairDraping8, "Hairstyling & Draping 8", "HAIRSTYLING & DRAPING 8.jpg"),
  createPortfolioItem("88", hairDraping9, "Hairstyling & Draping 9", "HAIRSTYLING & DRAPING 9.jpg"),
  createPortfolioItem("89", hairDraping10, "Hairstyling & Draping 10", "HAIRSTYLING & DRAPING 10.jpg"),
  createPortfolioItem("90", hairDraping11, "Hairstyling & Draping 11", "HAIRSTYLING & DRAPING 11.jpg"),
  createPortfolioItem("91", hairDraping12, "Hairstyling & Draping 12", "HAIRSTYLING & DRAPING 12.jpg"),
  createPortfolioItem("92", hairDraping13, "Hairstyling & Draping 13", "HAIRSTYLING & DRAPING 13.jpg"),
  createPortfolioItem("118", hairAnother1, "Hairstyling & Draping 14", "hair another 1.jpg"),
  createPortfolioItem("121", hairAnother2, "Hairstyling & Draping 15", "hair another 2.jpg"),
  createPortfolioItem("122", hairAnother3, "Hairstyling & Draping 16", "hair another 3.jpg"),
  createPortfolioItem("123", hairAnother4, "Hairstyling & Draping 17", "hair another 4.jpg"),
  createPortfolioItem("124", hairAnother5, "Hairstyling & Draping 18", "hair another 5.jpg"),
  createPortfolioItem("125", hairAnother6, "Hairstyling & Draping 19", "hair another 6.jpg"),
  
  // Fashion & Runway Looks
  createPortfolioItem("93", fr1, "Fashion & Runway Look 1", "IMG-20251103-WA0004.jpg"),
  createPortfolioItem("94", fr2, "Fashion & Runway Look 2", "IMG-20251103-WA0005.jpg"),
  createPortfolioItem("95", fr3, "Fashion & Runway Look 3", "IMG-20251103-WA0006.jpg"),
  createPortfolioItem("96", fr4, "Fashion & Runway Look 4", "IMG-20251103-WA0007.jpg"),
  createPortfolioItem("97", fr5, "Fashion & Runway Look 5", "IMG-20251103-WA0008.jpg"),
  createPortfolioItem("98", fr6, "Fashion & Runway Look 6", "IMG-20251103-WA0009.jpg"),
  createPortfolioItem("99", fr7, "Fashion & Runway Look 7", "IMG-20251103-WA0010.jpg"),
  createPortfolioItem("100", fr8, "Fashion & Runway Look 8", "IMG-20251103-WA0011.jpg"),
  createPortfolioItem("101", fr9, "Fashion & Runway Look 9", "IMG-20251103-WA0012.jpg"),
  createPortfolioItem("102", fr10, "Fashion & Runway Look 10", "IMG-20251103-WA0013.jpg"),
  createPortfolioItem("103", fr11, "Fashion & Runway Look 11", "IMG-20251103-WA0014.jpg"),
  createPortfolioItem("104", fr12, "Fashion & Runway Look 12", "IMG-20251103-WA0015.jpg"),
  createPortfolioItem("105", fr13, "Fashion & Runway Look 13", "IMG-20251103-WA0016.jpg"),
  createPortfolioItem("106", fr14, "Fashion & Runway Look 14", "IMG-20251103-WA0017.jpg"),
  createPortfolioItem("107", fr15, "Fashion & Runway Look 15", "IMG-20251103-WA0018.jpg"),
  createPortfolioItem("108", fr16, "Fashion & Runway Look 16", "IMG-20251103-WA0019.jpg"),
  createPortfolioItem("109", fr17, "Fashion & Runway Look 17", "IMG-20251103-WA0020.jpg"),
  createPortfolioItem("110", fr18, "Fashion & Runway Look 18", "IMG-20251103-WA0022.jpg"),
  createPortfolioItem("111", fr19, "Fashion & Runway Look 19", "IMG-20251103-WA0026.jpg"),
  createPortfolioItem("112", fr20, "Fashion & Runway Look 20", "IMG-20251103-WA0027.jpg"),
  createPortfolioItem("113", fr21, "Fashion & Runway Look 21", "IMG-20251103-WA0028.jpg"),
  createPortfolioItem("114", fr22, "Fashion & Runway Look 22", "IMG-20251103-WA0029.jpg"),
  createPortfolioItem("115", fr23, "Fashion & Runway Look 23", "IMG-20251103-WA0030.jpg"),
  createPortfolioItem("116", fr24, "Fashion & Runway Look 24", "IMG-20251103-WA0031.jpg"),
  
  // Additional Bridal
  createPortfolioItem("117", bridalAnother1, "Bridal Makeup Look 36", "bridal another 1.jpg"),
  createPortfolioItem("119", bridalAnother2, "Bridal Makeup Look 37", "bridal another 2.jpg"),
  createPortfolioItem("120", bridalAnother3, "Bridal Makeup Look 38", "bridal another 3.jpg"),
];

const categories = [
  { id: "bridal", label: "Bridal Makeup" },
  { id: "party", label: "Party Makeup" },
  { id: "mythology", label: "Mythology Makeup" },
  { id: "halloween", label: "Halloween Makeup" },
  { id: "eye-fashion", label: "HD & Airbrush makeup" },
  { id: "fashion-runway", label: "Fashion & Runway Looks" },
  { id: "hair", label: "Hair Styling" },
];

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState("bridal");
  const [lightboxImage, setLightboxImage] = useState<PortfolioItem | null>(null);

  const filteredItems = portfolioItems.filter((item) => item.category === selectedCategory);

  // Get unique categories for dynamic buttons
  const uniqueCategories = Array.from(
    new Set(portfolioItems.map((item) => item.category))
  ).map((cat) => categories.find((c) => c.id === cat) || { id: cat, label: cat });

  return (
    <section id="portfolio" className="py-10 md:py-12 bg-background">
      <div className="container mx-auto px-4 content-max-width">
        <div className="text-center mb-10 md:mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Portfolio</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Explore our stunning transformations and creative makeup artistry
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categories.map((category) => (
              <Button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? "bg-[#FF8A65] text-white shadow-lg hover:bg-[#FF7043]"
                    : "bg-white text-[#3D2B1F] border-2 border-[#FF8A65]/30 hover:bg-[#FF8A65]/10 hover:border-[#FF8A65]"
                }`}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Masonry Portfolio Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 md:gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative mb-4 md:mb-6 break-inside-avoid overflow-hidden rounded-lg cursor-pointer hover-popup animate-fade-in"
              onClick={() => setLightboxImage(item)}
            >
              <div className="relative">
              <img
                src={item.image}
                alt={item.title}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110 gpu-accelerated"
                loading="lazy"
                  decoding="async"
                />
                {/* Peach overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#FF8A65]/90 via-[#FF8A65]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                    <div className="text-center">
                      <span className="inline-block px-4 py-2 mb-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-semibold uppercase tracking-wide">
                        {categories.find((c) => c.id === item.category)?.label || item.category}
                      </span>
                      <h3 className="text-white font-bold text-lg md:text-xl mb-2">
                    {item.title}
                  </h3>
                      <span className="text-white/90 text-sm font-medium inline-flex items-center gap-2">
                        View
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
                {/* Category badge - always visible */}
                <div className="absolute top-3 left-3 opacity-100 group-hover:opacity-0 transition-opacity duration-300">
                  <span className="inline-block px-3 py-1 bg-[#FF8A65]/90 backdrop-blur-sm rounded-full text-white text-xs font-semibold uppercase tracking-wide shadow-lg">
                    {categories.find((c) => c.id === item.category)?.label || item.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {lightboxImage && (
          <div
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 animate-fade-in-scale"
            onClick={() => setLightboxImage(null)}
          >
            <button
              className="absolute top-4 right-4 text-white hover:text-primary transition-colors"
              onClick={() => setLightboxImage(null)}
              aria-label="Close lightbox"
            >
              <X className="w-8 h-8" />
            </button>
            <div className="max-w-6xl w-full">
              <img
                src={lightboxImage.image}
                alt={lightboxImage.title}
                className="w-full h-auto max-h-[90vh] object-contain rounded-lg"
              />
              <div className="text-center mt-4">
                <h3 className="text-white text-2xl font-semibold">
                  {lightboxImage.title}
                </h3>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;
