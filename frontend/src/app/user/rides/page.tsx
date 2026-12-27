"use client";

import { useEffect, useRef, useState } from "react";
import { Map, Marker, NavigationControl, LngLatBounds, setWorkerUrl } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { MapPin, Navigation, ShieldCheck, LocateFixed } from "lucide-react";
import NavBar from "../../common/NavBar";

setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");


type TawangPlace = {
    id: number;
    name: string;
    pickupPoint: string;
    type: string;
    lat: number | null;
    lng: number | null;
};

const TAWANG_CIRCLE_PLACES: TawangPlace[] = [
  {
    "id": 1,
    "name": "Lemberdung",
    "pickupPoint": "Lemberdung village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 2,
    "name": "Maidung",
    "pickupPoint": "Maidung village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 3,
    "name": "Mandrelling",
    "pickupPoint": "Mandrelling village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 4,
    "name": "New Lebrang",
    "pickupPoint": "New Lebrang village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 5,
    "name": "Khinmey Gonpa",
    "pickupPoint": "Khinmey Gonpa approach / public stopping area",
    "type": "Monastery / Gonpa",
    "lat": null,
    "lng": null
  },
  {
    "id": 6,
    "name": "Gormang Gonpa",
    "pickupPoint": "Gormang Gonpa approach / public stopping area",
    "type": "Monastery / Gonpa",
    "lat": null,
    "lng": null
  },
  {
    "id": 7,
    "name": "Ngang Gongma Gonpa",
    "pickupPoint": "Ngang Gongma Gonpa approach / public stopping area",
    "type": "Monastery / Gonpa",
    "lat": null,
    "lng": null
  },
  {
    "id": 8,
    "name": "Nodo",
    "pickupPoint": "Nodo village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 9,
    "name": "Paikhar",
    "pickupPoint": "Paikhar village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 10,
    "name": "Bathung",
    "pickupPoint": "Bathung village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 11,
    "name": "Beghar",
    "pickupPoint": "Beghar village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 12,
    "name": "Audung",
    "pickupPoint": "Audung village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 13,
    "name": "Boimkang",
    "pickupPoint": "Boimkang village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 14,
    "name": "Bongbong Chaksam",
    "pickupPoint": "Bongbong Chaksam village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 15,
    "name": "Jyarmang Ani Gonpa",
    "pickupPoint": "Jyarmang Ani Gonpa approach / public stopping area",
    "type": "Monastery / Gonpa",
    "lat": null,
    "lng": null
  },
  {
    "id": 16,
    "name": "Soma",
    "pickupPoint": "Soma village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 17,
    "name": "Thongmin Gonpa",
    "pickupPoint": "Thongmin Gonpa approach / public stopping area",
    "type": "Monastery / Gonpa",
    "lat": null,
    "lng": null
  },
  {
    "id": 18,
    "name": "8 K M Labour Camp",
    "pickupPoint": "8 K M Labour Camp entrance / nearby safe lay-by",
    "type": "Camp / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 19,
    "name": "Bemathang Gonpa",
    "pickupPoint": "Bemathang Gonpa approach / public stopping area",
    "type": "Monastery / Gonpa",
    "lat": null,
    "lng": null
  },
  {
    "id": 20,
    "name": "Bigha",
    "pickupPoint": "Bigha village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 21,
    "name": "Blemleng",
    "pickupPoint": "Blemleng village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 22,
    "name": "Bomba",
    "pickupPoint": "Bomba village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 23,
    "name": "Bomdir Supply",
    "pickupPoint": "Bomdir Supply village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 24,
    "name": "Bramadungchung",
    "pickupPoint": "Bramadungchung village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 25,
    "name": "Bumteng",
    "pickupPoint": "Bumteng village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 26,
    "name": "Famla",
    "pickupPoint": "Famla village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 27,
    "name": "Prangteng",
    "pickupPoint": "Prangteng village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 28,
    "name": "Saikhar",
    "pickupPoint": "Saikhar village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 29,
    "name": "Saikharteng",
    "pickupPoint": "Saikharteng village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 30,
    "name": "Sakpret",
    "pickupPoint": "Sakpret village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 31,
    "name": "Sangeeling",
    "pickupPoint": "Sangeeling village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 32,
    "name": "Sepling",
    "pickupPoint": "Sepling village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 33,
    "name": "Seru",
    "pickupPoint": "Seru village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 34,
    "name": "Ponkang",
    "pickupPoint": "Ponkang village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 35,
    "name": "Pamaghar",
    "pickupPoint": "Pamaghar village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 36,
    "name": "Boksar",
    "pickupPoint": "Boksar village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 37,
    "name": "Bomdir Basti",
    "pickupPoint": "Bomdir Basti village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 38,
    "name": "Bragyap",
    "pickupPoint": "Bragyap village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 39,
    "name": "Grenghar",
    "pickupPoint": "Grenghar village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 40,
    "name": "Jamkhar",
    "pickupPoint": "Jamkhar village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 41,
    "name": "Namtungtse",
    "pickupPoint": "Namtungtse village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 42,
    "name": "Themkhar",
    "pickupPoint": "Themkhar village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 43,
    "name": "Waikher",
    "pickupPoint": "Waikher village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 44,
    "name": "Changbu",
    "pickupPoint": "Changbu village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 45,
    "name": "Changprong",
    "pickupPoint": "Changprong village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 46,
    "name": "Changteng",
    "pickupPoint": "Changteng village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 47,
    "name": "Damgyen",
    "pickupPoint": "Damgyen village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 48,
    "name": "Darmong G",
    "pickupPoint": "Darmong G village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 49,
    "name": "Dharmakang",
    "pickupPoint": "Dharmakang village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 50,
    "name": "Dumgree",
    "pickupPoint": "Dumgree village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 51,
    "name": "Gyangkhar",
    "pickupPoint": "Gyangkhar village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 52,
    "name": "Chala Gonpa",
    "pickupPoint": "Chala Gonpa approach / public stopping area",
    "type": "Monastery / Gonpa",
    "lat": null,
    "lng": null
  },
  {
    "id": 53,
    "name": "Shabur",
    "pickupPoint": "Shabur village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 54,
    "name": "Shepeadung",
    "pickupPoint": "Shepeadung village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 55,
    "name": "Shyajing",
    "pickupPoint": "Shyajing village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 56,
    "name": "Shyo",
    "pickupPoint": "Shyo village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 57,
    "name": "Sohung",
    "pickupPoint": "Sohung village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 58,
    "name": "Surbi",
    "pickupPoint": "Surbi village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 59,
    "name": "Tawang Gompa",
    "pickupPoint": "Tawang Gompa approach / public stopping area",
    "type": "Monastery / Gonpa",
    "lat": null,
    "lng": null
  },
  {
    "id": 60,
    "name": "Teli",
    "pickupPoint": "Teli village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 61,
    "name": "Thongleng",
    "pickupPoint": "Thongleng village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 62,
    "name": "Khardung",
    "pickupPoint": "Khardung village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 63,
    "name": "Khrimu",
    "pickupPoint": "Khrimu village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 64,
    "name": "Kralling",
    "pickupPoint": "Kralling village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 65,
    "name": "Langateng",
    "pickupPoint": "Langateng village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 66,
    "name": "Langbutse",
    "pickupPoint": "Langbutse village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 67,
    "name": "Ruighar",
    "pickupPoint": "Ruighar village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 68,
    "name": "Tengteng",
    "pickupPoint": "Tengteng village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 69,
    "name": "Zyemteng",
    "pickupPoint": "Zyemteng village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 70,
    "name": "Gomkang",
    "pickupPoint": "Gomkang village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 71,
    "name": "Gompa Village",
    "pickupPoint": "Gompa Village approach / public stopping area",
    "type": "Monastery / Gonpa",
    "lat": null,
    "lng": null
  },
  {
    "id": 72,
    "name": "Lebrang",
    "pickupPoint": "Lebrang village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 73,
    "name": "Gormang",
    "pickupPoint": "Gormang village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 74,
    "name": "Gorze Gonpa",
    "pickupPoint": "Gorze Gonpa approach / public stopping area",
    "type": "Monastery / Gonpa",
    "lat": null,
    "lng": null
  },
  {
    "id": 75,
    "name": "Gridar Gonpa",
    "pickupPoint": "Gridar Gonpa approach / public stopping area",
    "type": "Monastery / Gonpa",
    "lat": null,
    "lng": null
  },
  {
    "id": 76,
    "name": "Gyada",
    "pickupPoint": "Gyada village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 77,
    "name": "Gyanggit",
    "pickupPoint": "Gyanggit village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 78,
    "name": "Lamrong",
    "pickupPoint": "Lamrong village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 79,
    "name": "Yusum",
    "pickupPoint": "Yusum village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 80,
    "name": "Yuesa Gonpa",
    "pickupPoint": "Yuesa Gonpa approach / public stopping area",
    "type": "Monastery / Gonpa",
    "lat": null,
    "lng": null
  },
  {
    "id": 81,
    "name": "Yubu",
    "pickupPoint": "Yubu village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 82,
    "name": "Urgelling",
    "pickupPoint": "Urgelling village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 83,
    "name": "Unghar",
    "pickupPoint": "Unghar village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 84,
    "name": "Tohsur Gonpa",
    "pickupPoint": "Tohsur Gonpa approach / public stopping area",
    "type": "Monastery / Gonpa",
    "lat": null,
    "lng": null
  },
  {
    "id": 85,
    "name": "Timelo",
    "pickupPoint": "Timelo village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 86,
    "name": "Tengpuche Gonpa",
    "pickupPoint": "Tengpuche Gonpa approach / public stopping area",
    "type": "Monastery / Gonpa",
    "lat": null,
    "lng": null
  },
  {
    "id": 87,
    "name": "Thespa Gonpa",
    "pickupPoint": "Thespa Gonpa approach / public stopping area",
    "type": "Monastery / Gonpa",
    "lat": null,
    "lng": null
  },
  {
    "id": 88,
    "name": "Khromten Gonpa",
    "pickupPoint": "Khromten Gonpa approach / public stopping area",
    "type": "Monastery / Gonpa",
    "lat": null,
    "lng": null
  },
  {
    "id": 89,
    "name": "Kitpi",
    "pickupPoint": "Kitpi village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 90,
    "name": "KitpiIi",
    "pickupPoint": "KitpiIi village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 91,
    "name": "Lhargong",
    "pickupPoint": "Lhargong village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 92,
    "name": "Namet",
    "pickupPoint": "Namet village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 93,
    "name": "Shernup",
    "pickupPoint": "Shernup village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 94,
    "name": "Tarmang Gonpa",
    "pickupPoint": "Tarmang Gonpa approach / public stopping area",
    "type": "Monastery / Gonpa",
    "lat": null,
    "lng": null
  },
  {
    "id": 95,
    "name": "Gyangong Ani Gompa",
    "pickupPoint": "Gyangong Ani Gompa approach / public stopping area",
    "type": "Monastery / Gonpa",
    "lat": null,
    "lng": null
  },
  {
    "id": 96,
    "name": "Jamyang Choikorling Gonpa",
    "pickupPoint": "Jamyang Choikorling Gonpa approach / public stopping area",
    "type": "Monastery / Gonpa",
    "lat": null,
    "lng": null
  },
  {
    "id": 97,
    "name": "Kangteng",
    "pickupPoint": "Kangteng village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 98,
    "name": "Kegorbteng",
    "pickupPoint": "Kegorbteng village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 99,
    "name": "Khartoth",
    "pickupPoint": "Khartoth village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 100,
    "name": "Khinmey",
    "pickupPoint": "Khinmey village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 101,
    "name": "Kitkhar",
    "pickupPoint": "Kitkhar village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 102,
    "name": "Gangkardung",
    "pickupPoint": "Gangkardung village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  },
  {
    "id": 103,
    "name": "Kyableng",
    "pickupPoint": "Kyableng village centre / main-road junction",
    "type": "Village / locality",
    "lat": null,
    "lng": null
  }
];

function searchTawangPlaces(query: string) {
    const normalized = query.trim().toLowerCase();
    const filtered = TAWANG_CIRCLE_PLACES.filter((place) =>
        !normalized ||
        place.name.toLowerCase().includes(normalized) ||
        place.pickupPoint.toLowerCase().includes(normalized) ||
        place.type.toLowerCase().includes(normalized)
    );

    // If GPS coordinates and verified place coordinates are available,
    // sort suggestions by real distance. The supplied workbook currently
    // has blank coordinates, so it safely falls back to directory order.
    return filtered;
}

async function geocodeTawangPlace(placeName: string): Promise<{ lat: number; lng: number } | null> {
    const query = `${placeName}, Tawang, Arunachal Pradesh, India`;
    const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&limit=5&lat=27.586&lon=91.859`;

    try {
        const response = await fetch(url);
        if (!response.ok) return null;
        const data = await response.json();
        const features = Array.isArray(data.features) ? data.features : [];

        // Prefer results explicitly located in Tawang / Arunachal Pradesh / India.
        const match = features.find((feature: any) => {
            const props = feature?.properties ?? {};
            const context = [props.city, props.county, props.state, props.country]
                .filter(Boolean).join(" ").toLowerCase();
            return context.includes("tawang") ||
                (context.includes("arunachal") && context.includes("india"));
        }) ?? features[0];

        const coordinates = match?.geometry?.coordinates;
        if (!Array.isArray(coordinates) || coordinates.length < 2) return null;

        const [lng, lat] = coordinates;
        if (typeof lat !== "number" || typeof lng !== "number" ||
            !Number.isFinite(lat) || !Number.isFinite(lng)) return null;

        // Reject results clearly outside the Tawang region.
        if (lat < 26.5 || lat > 28.5 || lng < 90.0 || lng > 93.0) return null;
        return { lat, lng };
    } catch (error) {
        console.error("Tawang geocoding error:", error);
        return null;
    }
}

export default function RidesPage() {
    const [rideType, setRideType] = useState<"bike" | "car">("bike");
    const [pickup, setPickup] = useState("");
    const [pickupCoords, setPickupCoords] = useState<{ lat: number; lng: number } | null>(null);
    const [destination, setDestination] = useState("");
    const [destinationCoords, setDestinationCoords] = useState<{ lat: number; lng: number } | null>(null);
    const [pickupResolving, setPickupResolving] = useState(false);
    const [destinationResolving, setDestinationResolving] = useState(false);
    const [geocodeMessage, setGeocodeMessage] = useState("");
    const [pickupSuggestionsOpen, setPickupSuggestionsOpen] = useState(false);
    const [destinationSuggestionsOpen, setDestinationSuggestionsOpen] = useState(false);
    const [pickupActiveIndex, setPickupActiveIndex] = useState(0);
    const [destinationActiveIndex, setDestinationActiveIndex] = useState(0);
    const mapContainer = useRef<HTMLDivElement | null>(null);
    const mapRef = useRef<Map | null>(null);
    const markerRef = useRef<Marker | null>(null);
    const pickupMarkerRef = useRef<Marker | null>(null);
    const destinationMarkerRef = useRef<Marker | null>(null);
    const watchIdRef = useRef<number | null>(null);

    const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(null);
    const [locationLoading, setLocationLoading] = useState(true);
    const [locationError, setLocationError] = useState("");
    const [mapReady, setMapReady] = useState(false);
    const [mapError, setMapError] = useState("");
    const hasCenteredOnLocationRef = useRef(false);
    const canSearch = destination.trim();
    const pickupSuggestions = searchTawangPlaces(pickup).slice(0, 8);
    const destinationSuggestions = searchTawangPlaces(destination).slice(0, 10);

    const selectPickup = async (place: TawangPlace) => {
        setPickup(place.name);
        setPickupCoords(null);
        setPickupSuggestionsOpen(false);
        setPickupActiveIndex(0);
        setPickupResolving(true);
        setGeocodeMessage("");

        const coords = place.lat != null && place.lng != null
            ? { lat: place.lat, lng: place.lng }
            : await geocodeTawangPlace(place.name);

        setPickupCoords(coords);
        setPickupResolving(false);
        if (!coords) {
            setGeocodeMessage(`Could not locate ${place.name} accurately. Try another nearby landmark or use the map later to pin it.`);
        }
    };

    const selectDestination = async (place: TawangPlace) => {
        setDestination(place.name);
        setDestinationCoords(null);
        setDestinationSuggestionsOpen(false);
        setDestinationActiveIndex(0);
        setDestinationResolving(true);
        setGeocodeMessage("");

        const coords = place.lat != null && place.lng != null
            ? { lat: place.lat, lng: place.lng }
            : await geocodeTawangPlace(place.name);

        setDestinationCoords(coords);
        setDestinationResolving(false);
        if (!coords) {
            setGeocodeMessage(`Could not locate ${place.name} accurately. Try another nearby landmark or use the map later to pin it.`);
        }
    };

    const handlePickupKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Escape") {
            setPickupSuggestionsOpen(false);
            return;
        }
        if (!pickupSuggestionsOpen || !pickupSuggestions.length) return;
        if (event.key === "ArrowDown") {
            event.preventDefault();
            setPickupActiveIndex((index) => (index + 1) % pickupSuggestions.length);
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setPickupActiveIndex((index) => (index - 1 + pickupSuggestions.length) % pickupSuggestions.length);
        } else if (event.key === "Enter") {
            event.preventDefault();
            selectPickup(pickupSuggestions[pickupActiveIndex] ?? pickupSuggestions[0]);
        }
    };

    const handleDestinationKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Escape") {
            setDestinationSuggestionsOpen(false);
            return;
        }
        if (!destinationSuggestionsOpen || !destinationSuggestions.length) return;
        if (event.key === "ArrowDown") {
            event.preventDefault();
            setDestinationActiveIndex((index) => (index + 1) % destinationSuggestions.length);
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setDestinationActiveIndex((index) => (index - 1 + destinationSuggestions.length) % destinationSuggestions.length);
        } else if (event.key === "Enter") {
            event.preventDefault();
            selectDestination(destinationSuggestions[destinationActiveIndex] ?? destinationSuggestions[0]);
        }
    };

    useEffect(() => {
        if (!navigator.geolocation) {
            setLocationError("Location is not supported by this browser.");
            setLocationLoading(false);
            return;
        }

        watchIdRef.current = navigator.geolocation.watchPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;

                setCurrentLocation({ lat, lng });
                setLocationLoading(false);
                setLocationError("");

                
            },
            (error) => {
                console.error("Location error:", error);
                setLocationLoading(false);
                setLocationError("Please allow location access to detect your pickup point.");
            },
            {
                enableHighAccuracy: true,
                maximumAge: 5000,
                timeout: 10000,
            },
        );

        return () => {
            if (watchIdRef.current !== null) {
                navigator.geolocation.clearWatch(watchIdRef.current);
            }
        };
    }, []);

    useEffect(() => {
        if (!mapContainer.current || mapRef.current) {
            return;
        }
    
        const container = mapContainer.current;
        const map = new Map({
            container,
            style: "https://tiles.openfreemap.org/styles/liberty",
            center: [91.8584, 27.5874],
            zoom: 13,
            minZoom: 3,
            maxZoom: 19,
            attributionControl: {},
            trackResize: true,
        });

        mapRef.current = map;
        map.addControl(new NavigationControl(), "top-right");

        // MapLibre can initialize before the grid/flex layout has its final size.
        // Observe the actual map panel and force a resize when its dimensions settle.
        const resizeObserver = new ResizeObserver(() => {
            if (mapRef.current) map.resize();
        });
        resizeObserver.observe(container);
        if (container.parentElement) resizeObserver.observe(container.parentElement);

        map.once("load", () => {
            requestAnimationFrame(() => {
                map.resize();
                setMapReady(true);
                setMapError("");
            });
        });

        map.on("error", (event) => {
            console.error("TRAVELORA MAP Error:", event.error);
            if (!mapReady) {
                setMapError("Map tiles are taking longer to load. Check your internet connection and refresh.");
            }
        });

        const resizeOnVisible = () => requestAnimationFrame(() => map.resize());
        window.addEventListener("resize", resizeOnVisible);

        return () => {
            window.removeEventListener("resize", resizeOnVisible);
            resizeObserver.disconnect();
            pickupMarkerRef.current?.remove();
            destinationMarkerRef.current?.remove();
            markerRef.current?.remove();
            pickupMarkerRef.current = null;
            destinationMarkerRef.current = null;
            markerRef.current = null;
            map.remove();
            mapRef.current = null;
        };
    }, []);

    // Render selected pickup and destination as independent map markers.
    useEffect(() => {
        if (!mapRef.current || !mapReady) return;
        const map = mapRef.current;

        if (pickupCoords) {
            if (!pickupMarkerRef.current) {
                pickupMarkerRef.current = new Marker({ color: "#22C55E" })
                    .setLngLat([pickupCoords.lng, pickupCoords.lat])
                    .addTo(map);
            } else {
                pickupMarkerRef.current.setLngLat([pickupCoords.lng, pickupCoords.lat]);
            }
        } else if (pickupMarkerRef.current) {
            pickupMarkerRef.current.remove();
            pickupMarkerRef.current = null;
        }

        if (destinationCoords) {
            if (!destinationMarkerRef.current) {
                destinationMarkerRef.current = new Marker({ color: "#F97316" })
                    .setLngLat([destinationCoords.lng, destinationCoords.lat])
                    .addTo(map);
            } else {
                destinationMarkerRef.current.setLngLat([destinationCoords.lng, destinationCoords.lat]);
            }
        } else if (destinationMarkerRef.current) {
            destinationMarkerRef.current.remove();
            destinationMarkerRef.current = null;
        }

        if (pickupCoords && destinationCoords) {
            const bounds = new LngLatBounds(
                [pickupCoords.lng, pickupCoords.lat],
                [destinationCoords.lng, destinationCoords.lat]
            );
            map.fitBounds(bounds, { padding: 90, maxZoom: 15, duration: 900 });
        } else if (pickupCoords) {
            map.flyTo({ center: [pickupCoords.lng, pickupCoords.lat], zoom: 15, duration: 800 });
        } else if (destinationCoords) {
            map.flyTo({ center: [destinationCoords.lng, destinationCoords.lat], zoom: 15, duration: 800 });
        }
    }, [pickupCoords, destinationCoords, mapReady]);

    useEffect(() => {
        if (!mapRef.current || !mapReady || !currentLocation) {
            return;
        }
    
        const { lat, lng } = currentLocation;
    
        if (!markerRef.current) {
            markerRef.current = new Marker({
                color: "#2F80FF",
            })
                .setLngLat([lng, lat])
                .addTo(mapRef.current);
        } else {
            markerRef.current.setLngLat([lng, lat]);
        }
    
       if(!hasCenteredOnLocationRef.current) {
            mapRef.current.flyTo({
                center: [lng, lat],
                zoom: 16,
                duration: 1000,
            });
            
            hasCenteredOnLocationRef.current = true;
       }
    }, [currentLocation, mapReady]);

    return (
        <main className="min-h-screen overflow-hidden bg-[#070a0f] text-[#f5f7fa]">
            <NavBar />
            <section className="relative mx-auto h-[calc(100dvh-96px)] min-h-[620px] max-w-[1600px] px-5 pb-5 pt-28 lg:px-8">
                <div className="relative grid h-full min-h-0 grid-cols-1 gap-5 lg:grid-cols-[0.85fr_1.15fr]">
                    <div className="absolute bottom-4 left-4 right-4 z-20 max-h-[58%] overflow-y-auto rounded-[30px] border border-white/[0.08] bg-[#0d121a]/95 p-5 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-7 lg:static lg:z-auto lg:max-h-none lg:overflow-visible lg:bg-[#0d121a]">
                        <div className="grid grid-cols-2 gap-2 rounded-2xl bg-[#080c12] p-1.5">
                            <button type="button" onClick={() => setRideType("bike")} className={`flex h-12 items-center justify-center gap-2 rounded-xl text-sm font-bold transition ${rideType === "bike" ? "bg-[#1769e0] text-white shadow-[0_8px_25px_rgba(47,128,255,0.25)]" : "text-white/45 hover:text-white/75"}`}>
                                🏍️ Bike
                            </button>

                            <button type="button" onClick={() => setRideType("car")} className={`flex h-12 items-center justify-center gap-2 rounded-xl text-sm font-bold transition ${rideType === "car" ? "bg-[#1769e0] text-white shadow-[0_8px_25px_rgba(47,128,255,0.25)]" : "text-white/45 hover:text-white/75"}`}>
                                🚗 Car
                            </button>
                        </div>

                        <div className="mt-6">
                            <div className="relative">
                                <div className="absolute left-[17px] top-12 h-[74px] border-l border-dashed border-slate-300" />

                                <div className="flex gap-4">
                                    <div className="mt-4 grid size-9 shrink-0 place-items-center rounded-xl border border-[#1769e0]/20 bg-[#1769e0]/10 text-[#4f96ff]">
                                        <MapPin size={18} />
                                    </div>

                                    <div className="relative min-w-0 flex-1">
                                        <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500">Pickup</label>

                                        <div className="flex h-[52px] overflow-hidden rounded-xl border border-white/[0.08] bg-[#080c12] transition focus-within:border-[#1769e0]">
                                            <input
                                                type="text"
                                                value={pickup}
                                                onFocus={() => { setPickupSuggestionsOpen(true); setPickupActiveIndex(0); }}
                                                onKeyDown={handlePickupKeyDown}
                                                onChange={(e) => { setPickup(e.target.value); setPickupCoords(null); setPickupActiveIndex(0); setPickupSuggestionsOpen(true); }}
                                                placeholder="Search pickup location"
                                                className="min-w-0 flex-1 bg-transparent px-4 text-sm font-medium text-white outline-none placeholder:text-white/25"
                                            />

                                            <button type="button" onClick={() => {
                                                if (!currentLocation) return;
                                                setPickup("Current location");
                                                setPickupCoords(currentLocation);
                                                setPickupSuggestionsOpen(false);
                                                if (mapRef.current) {
                                                    mapRef.current.flyTo({ center: [currentLocation.lng, currentLocation.lat], zoom: 17, duration: 700 });
                                                }
                                            }} disabled={!currentLocation} title={currentLocation ? "Use current location" : "Detecting location..."} className="grid w-[20%] min-w-[56px] place-items-center border-l border-white/[0.08] text-[#4f96ff] transition hover:bg-[#1769e0]/10 disabled:cursor-not-allowed disabled:text-white/20">
                                                <LocateFixed size={20} />
                                            </button>
                                        </div>

                                        {pickupSuggestionsOpen && (
                                            <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-64 overflow-y-auto rounded-2xl border border-white/10 bg-[#101722] p-2 shadow-2xl">
                                                <p className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-white/35">Tawang Circle pickup areas</p>
                                                {pickupSuggestions.length ? pickupSuggestions.map((place) => (
                                                    <button
                                                        type="button"
                                                        key={place.id}
                                                        onMouseDown={(event) => event.preventDefault()}
                                                        onClick={() => selectPickup(place)}
                                                        className={`flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left transition ${pickupActiveIndex === pickupSuggestions.findIndex((item) => item.id === place.id) ? "bg-[#1769e0]/20 ring-1 ring-[#1769e0]/40" : "hover:bg-white/[0.07]"}`}
                                                    >
                                                        <MapPin size={16} className="mt-0.5 shrink-0 text-[#4f96ff]" />
                                                        <span className="min-w-0">
                                                            <span className="block text-sm font-semibold text-white">{place.name}</span>
                                                            <span className="mt-1 block text-xs text-white/40">{place.type}</span>
                                                        </span>
                                                    </button>
                                                )) : <p className="px-3 py-4 text-xs text-white/40">No matching area found.</p>}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="mt-5 flex gap-4">
                                    <div className="mt-4 grid size-9 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-white/60">
                                        <Navigation size={17} />
                                    </div>

                                    <div className="relative min-w-0 flex-1">
                                        <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500">Destination</label>
                                        <input
                                            type="text"
                                            value={destination}
                                            onFocus={() => { setDestinationSuggestionsOpen(true); setDestinationActiveIndex(0); }}
                                            onKeyDown={handleDestinationKeyDown}
                                            onChange={(e) => { setDestination(e.target.value); setDestinationCoords(null); setDestinationActiveIndex(0); setDestinationSuggestionsOpen(true); }}
                                            placeholder="Search destination area"
                                            className="h-[52px] w-full rounded-xl border border-white/[0.08] bg-[#080c12] px-4 text-sm font-medium text-white outline-none transition placeholder:text-white/25 focus:border-[#1769e0] focus:bg-[#0d121a]"
                                        />

                                        {destinationSuggestionsOpen && (
                                            <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-64 overflow-y-auto rounded-2xl border border-white/10 bg-[#101722] p-2 shadow-2xl">
                                                <p className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-white/35">Choose from Tawang Circle</p>
                                                {destinationSuggestions.length ? destinationSuggestions.map((place) => (
                                                    <button
                                                        type="button"
                                                        key={place.id}
                                                        onMouseDown={(event) => event.preventDefault()}
                                                        onClick={() => selectDestination(place)}
                                                        className={`flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left transition ${destinationActiveIndex === destinationSuggestions.findIndex((item) => item.id === place.id) ? "bg-[#1769e0]/20 ring-1 ring-[#1769e0]/40" : "hover:bg-white/[0.07]"}`}
                                                    >
                                                        <Navigation size={16} className="mt-0.5 shrink-0 text-[#4f96ff]" />
                                                        <span className="min-w-0">
                                                            <span className="block text-sm font-semibold text-white">{place.name}</span>
                                                            <span className="mt-1 block text-xs text-white/40">{place.type}</span>
                                                        </span>
                                                    </button>
                                                )) : <p className="px-3 py-4 text-xs text-white/40">No matching area found.</p>}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {(pickupResolving || destinationResolving) && (
                            <p className="mt-3 text-xs font-medium text-[#7db2ff]">
                                Locating selected area on map...
                            </p>
                        )}
                        {geocodeMessage && (
                            <p className="mt-3 rounded-xl border border-amber-400/20 bg-amber-400/5 px-3 py-2 text-xs text-amber-200">
                                {geocodeMessage}
                            </p>
                        )}

                        <button type="button" disabled={!canSearch} className="mt-5 h-[54px] w-full rounded-2xl bg-[#1769e0] px-5 text-sm font-bold text-white shadow-[0_12px_30px_rgba(47,128,255,0.25)] transition hover:bg-[#287ff5] disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-white/25 disabled:shadow-none">
                            Book {rideType === "bike" ? "Bike" : "Car"} Ride
                        </button>
                    </div>

                    <div className="absolute inset-0 order-first h-full min-h-[430px] overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#0b1017] shadow-[0_30px_90px_rgba(0,0,0,0.45)] lg:relative lg:inset-auto lg:order-none lg:h-full lg:min-h-[430px]">
                        <div className="relative h-full min-h-[430px] w-full overflow-hidden lg:min-h-0">
                            <div ref={mapContainer} className="absolute inset-0 h-full w-full" />

                            {!mapReady && !mapError && (
                                <div className="absolute left-4 top-4 z-10 rounded-xl border border-white/10 bg-[#0d121a]/90 px-4 py-3 text-xs font-semibold text-white/70 backdrop-blur">
                                    Loading map...
                                </div>
                            )}

                            {mapError && (
                                <div className="absolute left-4 right-4 top-4 z-10 rounded-xl border border-amber-400/20 bg-[#0d121a]/95 px-4 py-3 text-xs font-semibold text-amber-200 backdrop-blur">
                                    {mapError}
                                </div>
                            )}

                            {locationLoading && (
                                <div className="absolute bottom-4 left-4 z-10 rounded-xl border border-white/10 bg-[#0d121a]/90 px-4 py-3 text-xs font-semibold text-white/70 backdrop-blur">
                                    Detecting your location...
                                </div>
                            )}

                            {locationError && (
                                <div className="absolute left-4 right-4 top-4 z-10 rounded-xl border border-red-400/20 bg-[#0d121a]/95 px-4 py-3 text-xs font-semibold text-red-300 backdrop-blur">
                                    {locationError}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
