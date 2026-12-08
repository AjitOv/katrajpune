"use client"

import { useState, useEffect, useMemo } from "react"
import Link from "next/link"
import {
  Bus,
  Utensils,
  ShieldAlert,
  Clock,
  Search,
  Phone,
  MapPin,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Sparkles,
  TrainFront,
  Coffee,
  Stethoscope,
} from "lucide-react"

interface BusRoute {
  routeNo: string
  destination: string
  via: string
  frequency: string
  firstBus: string
  lastBus: string
  tag: "IT Park" | "City Center" | "East Pune" | "West Pune" | "Weekend"
}

const BUS_ROUTES: BusRoute[] = [
  {
    routeNo: "100 / 100A",
    destination: "Hinjawadi Maan Phase 3",
    via: "NH-48 Bypass, Warje, Chandni Chowk, Wakad",
    frequency: "Every 15 mins",
    firstBus: "06:00 AM",
    lastBus: "10:15 PM",
    tag: "IT Park",
  },
  {
    routeNo: "2",
    destination: "Shivajinagar / Pune Station",
    via: "Balajinagar, Padmavati, Swargate, Tilak Road",
    frequency: "Every 8 mins",
    firstBus: "05:30 AM",
    lastBus: "11:30 PM",
    tag: "City Center",
  },
  {
    routeNo: "11 / 11A",
    destination: "Pune Railway Station",
    via: "Katraj Dairy, Swargate, MG Road, Camp",
    frequency: "Every 12 mins",
    firstBus: "05:45 AM",
    lastBus: "11:00 PM",
    tag: "City Center",
  },
  {
    routeNo: "29",
    destination: "Hadapsar / Magarpatta City",
    via: "Katraj-Kondhwa Rd, Khadi Machine, Saswad Rd",
    frequency: "Every 20 mins",
    firstBus: "06:15 AM",
    lastBus: "10:00 PM",
    tag: "East Pune",
  },
  {
    routeNo: "30",
    destination: "Kothrud Stand / Karve Nagar",
    via: "Ambegaon, Warje Malwadi, Vanaz Corner",
    frequency: "Every 15 mins",
    firstBus: "06:00 AM",
    lastBus: "10:30 PM",
    tag: "West Pune",
  },
  {
    routeNo: "299",
    destination: "Nigdi / Bhosari MIDC",
    via: "NH-48 Highway Express, Wakad, Pimpri",
    frequency: "Every 25 mins",
    firstBus: "06:30 AM",
    lastBus: "09:45 PM",
    tag: "IT Park",
  },
  {
    routeNo: "50",
    destination: "Sinhagad Fort Foothill (Donje)",
    via: "Ambegaon, Narhe, Dhayari, Khadakwasla Dam",
    frequency: "Every 30 mins",
    firstBus: "06:30 AM",
    lastBus: "08:30 PM",
    tag: "Weekend",
  },
]

interface FoodSpot {
  name: string
  area: string
  priceRange: string
  specialty: string
  category: "mess" | "misal" | "latenight"
  timing: string
}

const FOOD_SPOTS: FoodSpot[] = [
  {
    name: "Mauli Mess & Bhojanalay",
    area: "Behind Bharati Law College",
    priceRange: "₹70 / Thali",
    specialty: "Unlimited homestyle chapati, 2 bhaji, dal-rice & Sunday sweet",
    category: "mess",
    timing: "11:30 AM – 3:00 PM, 7:30 PM – 10:30 PM",
  },
  {
    name: "Annapurna Student Mess",
    area: "Wonder City Road, Katraj",
    priceRange: "₹2,400 / Month",
    specialty: "Pure veg Maharashtrian & North Indian monthly tiffin plans",
    category: "mess",
    timing: "12:00 PM – 3:00 PM, 7:30 PM – 10:30 PM",
  },
  {
    name: "Kolhapuri Swad Dining",
    area: "Bharati Vidyapeeth Back Gate",
    priceRange: "₹90 – ₹140",
    specialty: "Spicy tambda-pandhra rassa thali on Wed & Sun",
    category: "mess",
    timing: "12:00 PM – 11:00 PM",
  },
  {
    name: "Katakirr Misal (Katraj)",
    area: "Pune-Satara Rd, near Katraj Chowk",
    priceRange: "₹100 – ₹120",
    specialty: "3-tier spice levels (Tikha/Medium/Light) with crispy farsan & taak",
    category: "misal",
    timing: "07:30 AM – 03:30 PM",
  },
  {
    name: "Hotel Samarth Misal",
    area: "Katraj-Dehu Bypass, Ambegaon BK",
    priceRange: "₹85 / Plate",
    specialty: "Slow-cooked black masala (Kala Rassa) matki misal",
    category: "misal",
    timing: "07:00 AM – 04:00 PM",
  },
  {
    name: "Sai Misal House",
    area: "Bharati Vidyapeeth Back Gate",
    priceRange: "₹75 / Plate",
    specialty: "Student favorite with extra hot tarri & butter pav",
    category: "misal",
    timing: "08:00 AM – 05:00 PM",
  },
  {
    name: "BV Back Gate Chai & Bun Maska Adda",
    area: "Bharati Vidyapeeth Campus Lane",
    priceRange: "₹20 – ₹60",
    specialty: "Adrak chai, cheese bun maska, maggi & cold coffee for night owls",
    category: "latenight",
    timing: "06:00 PM – 02:00 AM",
  },
  {
    name: "Katraj Chowk Late-Night Roll & Poha",
    area: "Katraj Bus Depot Junction",
    priceRange: "₹40 – ₹110",
    specialty: "Hot kanda poha, egg rolls & masala chai for highway travelers",
    category: "latenight",
    timing: "10:00 PM – 04:30 AM",
  },
]

const EMERGENCY_CONTACTS = [
  { name: "Maharashtra Emergency Ambulance", number: "108", note: "24/7 Toll-Free Medical Dispatch", badge: "Medical" },
  { name: "Police Control Room", number: "112", note: "Unified Emergency Response", badge: "Police" },
  { name: "Bharati Vidyapeeth Police Station", number: "02024372744", display: "020 2437 2744", note: "Katraj & Dhankawadi Jurisdiction", badge: "Local Police" },
  { name: "Bharati Hospital Trauma & Casualty", number: "02040555555", display: "020 4055 5555", note: "24/7 ICU, Casualty & Blood Bank", badge: "Hospital" },
  { name: "Katraj Fire Brigade Station", number: "101", note: "24/7 Fire & Rescue", badge: "Fire" },
]

export default function DailyPulseClient() {
  const [busQuery, setBusQuery] = useState("")
  const [busTag, setBusTag] = useState<string>("All")
  const [foodTab, setFoodTab] = useState<"mess" | "misal" | "latenight">("mess")
  const [istInfo, setIstInfo] = useState<{
    dayName: string
    timeLabel: string
    zooOpen: boolean
    zooStatusText: string
    dairyStatusText: string
  } | null>(null)

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const istString = now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
      const istDate = new Date(istString)
      const dayIndex = istDate.getDay() // 0 Sun .. 3 Wed
      const hours = istDate.getHours()
      const mins = istDate.getMinutes()
      const totalMins = hours * 60 + mins

      const dayName = istDate.toLocaleDateString("en-IN", { weekday: "long" })
      const timeLabel = istDate.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      })

      let zooOpen = false
      let zooStatusText = ""
      if (dayIndex === 3) {
        zooOpen = false
        zooStatusText = "Closed Today (Wednesday Maintenance Holiday)"
      } else if (totalMins >= 9 * 60 + 30 && totalMins < 17 * 60 + 30) {
        zooOpen = true
        zooStatusText = "Open Now (Ticket counter closes 5:00 PM)"
      } else if (totalMins < 9 * 60 + 30) {
        zooOpen = false
        zooStatusText = "Opens Today at 9:30 AM"
      } else {
        zooOpen = false
        zooStatusText = "Closed for Today (Reopens 9:30 AM)"
      }

      const dairyOpen = totalMins >= 7 * 60 && totalMins < 21 * 60
      const dairyStatusText = dairyOpen
        ? "Parlour Open (Fresh Milk, Mastani & Shrikhand)"
        : "Parlour Closed (Open 7:00 AM – 9:00 PM)"

      setIstInfo({ dayName, timeLabel, zooOpen, zooStatusText, dairyStatusText })
    }

    updateTime()
    const timer = setInterval(updateTime, 60000)
    return () => clearInterval(timer)
  }, [])

  const filteredBuses = useMemo(() => {
    const q = busQuery.trim().toLowerCase()
    return BUS_ROUTES.filter((r) => {
      const matchesTag = busTag === "All" || r.tag === busTag
      const matchesQ =
        !q ||
        r.routeNo.toLowerCase().includes(q) ||
        r.destination.toLowerCase().includes(q) ||
        r.via.toLowerCase().includes(q)
      return matchesTag && matchesQ
    })
  }, [busQuery, busTag])

  const filteredFood = useMemo(
    () => FOOD_SPOTS.filter((f) => f.category === foodTab),
    [foodTab]
  )

  return (
    <div className="space-y-12">
      {/* 1. Live Katraj Zoo & Dairy Status Banner */}
      <section aria-labelledby="live-status-heading" className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-navy/10 p-6 shadow-sm space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-orange">
                Live Tourist Status • {istInfo ? `${istInfo.dayName}, ${istInfo.timeLabel} IST` : "Katraj"}
              </span>
              <h2 id="live-status-heading" className="text-xl font-black text-navy mt-1">
                🦁 Rajiv Gandhi Zoo &amp; Snake Park
              </h2>
            </div>
            {istInfo && (
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold shrink-0 ${
                  istInfo.zooOpen
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-rose-50 text-rose-700 border border-rose-200"
                }`}
              >
                {istInfo.zooOpen ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                <span>{istInfo.zooOpen ? "Open Now" : "Closed"}</span>
              </span>
            )}
          </div>

          <p className="text-sm font-semibold text-navy/80">
            {istInfo ? istInfo.zooStatusText : "Open Thu–Tue, 9:30 AM – 5:30 PM (Closed Wednesdays)"}
          </p>

          <div className="grid grid-cols-3 gap-2 text-center bg-gray-50 rounded-xl p-3 border border-navy/5 text-xs">
            <div>
              <span className="text-gray-500 block">Adult</span>
              <strong className="text-navy font-extrabold">₹40</strong>
            </div>
            <div>
              <span className="text-gray-500 block">Child</span>
              <strong className="text-navy font-extrabold">₹25</strong>
            </div>
            <div>
              <span className="text-gray-500 block">Buggy Car</span>
              <strong className="text-navy font-extrabold">₹40</strong>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
            <Link
              href="/guides/rajiv-gandhi-zoo-katraj-guide"
              className="font-bold text-orange hover:underline inline-flex items-center gap-1"
            >
              <span>Full Zoo &amp; Safari Guide</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/category/restaurants"
              className="font-semibold text-navy/70 hover:text-navy underline"
            >
              Restaurants near Zoo →
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-navy/10 p-6 shadow-sm space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                Daily Landmark • Katraj Dairy Chowk
              </span>
              <h2 className="text-xl font-black text-navy mt-1">
                🥛 Katraj Dairy Fresh Outlet
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200 shrink-0">
              <Clock className="w-3.5 h-3.5" />
              <span>7 AM – 9 PM</span>
            </span>
          </div>

          <p className="text-sm font-semibold text-navy/80">
            {istInfo ? istInfo.dairyStatusText : "Fresh Katraj Milk, Shrikhand, Paneer & Mastani"}
          </p>

          <div className="bg-blue-50/50 rounded-xl p-3 border border-blue-100 text-xs text-gray-700 leading-relaxed">
            <strong>Local Favorite:</strong> Stop by the Katraj Dairy Parlor on Pune-Satara Road for authentic Amrakhand, Mango Mastani, and fresh A2 dairy products.
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
            <Link
              href="/locality/katraj-dairy"
              className="font-bold text-blue-700 hover:underline inline-flex items-center gap-1"
            >
              <span>Explore Katraj Dairy Businesses</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/guides/katraj-lake-peshwa-aqueduct-heritage"
              className="font-semibold text-navy/70 hover:text-navy underline"
            >
              Katraj Lake Heritage →
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Katraj PMPML Bus & Transit Radar */}
      <section aria-labelledby="bus-radar-heading" className="bg-white rounded-3xl border border-navy/10 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-navy/10 pb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange">
              <Bus className="w-4 h-4" />
              <span>Katraj Bus Depot Commuter Tool</span>
            </div>
            <h2 id="bus-radar-heading" className="text-2xl font-black text-navy mt-1">
              🚌 PMPML Direct Bus Radar from Katraj
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Find direct bus numbers, frequency, and timings to Hinjawadi IT Park, Swargate, Pune Station, and Kothrud.
            </p>
          </div>
          <Link
            href="/guides/katraj-bus-depot-pmpml-transit-guide"
            className="shrink-0 text-xs font-bold px-4 py-2.5 rounded-xl bg-navy text-white hover:bg-blue transition-colors inline-flex items-center gap-1.5"
          >
            <span>Full Depot Guide</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Search & Tag Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-gray-400" />
            <input
              type="text"
              value={busQuery}
              onChange={(e) => setBusQuery(e.target.value)}
              placeholder="Search destination or bus no. (e.g. Hinjawadi, 100, Swargate...)"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-navy/20 text-sm focus:outline-none focus:border-orange focus:ring-1 focus:ring-orange"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {["All", "IT Park", "City Center", "East Pune", "West Pune", "Weekend"].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setBusTag(tag)}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
                  busTag === tag
                    ? "bg-orange text-white shadow-sm"
                    : "bg-gray-100 text-navy/70 hover:bg-gray-200"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Bus Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredBuses.map((bus) => (
            <div
              key={bus.routeNo}
              className="p-4 rounded-2xl border border-navy/10 bg-gray-50/60 hover:border-orange/40 hover:bg-white transition-all space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-navy text-white font-black text-xs">
                  Bus {bus.routeNo}
                </span>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  {bus.frequency}
                </span>
              </div>
              <h3 className="font-bold text-navy text-sm">{bus.destination}</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                <strong>Via:</strong> {bus.via}
              </p>
              <div className="pt-2 border-t border-navy/5 flex items-center justify-between text-[11px] text-gray-500">
                <span>First: <strong>{bus.firstBus}</strong></span>
                <span>Last: <strong>{bus.lastBus}</strong></span>
              </div>
            </div>
          ))}
          {filteredBuses.length === 0 && (
            <div className="col-span-full text-center py-8 text-sm text-gray-500">
              No matching bus routes found. Try searching &quot;Hinjawadi&quot;, &quot;Station&quot;, or &quot;100&quot;.
            </div>
          )}
        </div>
      </section>

      {/* 3. Katraj Student & Foodie Radar */}
      <section aria-labelledby="food-radar-heading" className="bg-white rounded-3xl border border-navy/10 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-navy/10 pb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange">
              <Utensils className="w-4 h-4" />
              <span>Bharati Vidyapeeth &amp; Katraj Chowk</span>
            </div>
            <h2 id="food-radar-heading" className="text-2xl font-black text-navy mt-1">
              🍲 Katraj Student &amp; Foodie Radar
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Budget student mess under ₹90, authentic Puneri misal spots, and late-night chai addas.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/category/restaurants"
              className="text-xs font-bold px-4 py-2.5 rounded-xl bg-orange text-white hover:bg-orange/90 transition-colors inline-flex items-center gap-1.5"
            >
              <span>All 190+ Katraj Eateries</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Food Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: "mess" as const, label: "🍛 Budget Mess & Thali" },
            { id: "misal" as const, label: "🔥 Top Misal Spots" },
            { id: "latenight" as const, label: "☕ Late-Night Chai & Snacks" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFoodTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                foodTab === tab.id
                  ? "bg-navy text-white shadow-sm"
                  : "bg-gray-100 text-navy/70 hover:bg-gray-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filteredFood.map((spot) => (
            <div
              key={spot.name}
              className="p-5 rounded-2xl border border-navy/10 bg-gray-50/50 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-bold text-navy text-sm">{spot.name}</h3>
                  <span className="text-[11px] font-extrabold text-orange bg-orange/10 px-2 py-0.5 rounded-full shrink-0">
                    {spot.priceRange}
                  </span>
                </div>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-orange shrink-0" />
                  <span>{spot.area}</span>
                </p>
                <p className="text-xs text-gray-700 leading-relaxed">{spot.specialty}</p>
              </div>
              <div className="pt-2 border-t border-navy/5 text-[11px] text-gray-500 flex items-center gap-1">
                <Clock className="w-3 h-3 shrink-0" />
                <span>{spot.timing}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2 flex flex-wrap gap-4 text-xs">
          <Link href="/guides/best-misal-in-katraj" className="font-bold text-orange hover:underline">
            Read Top 10 Misal Ranking →
          </Link>
          <Link href="/guides/student-living-guide-bharati-vidyapeeth-katraj" className="font-bold text-navy hover:underline">
            Read Complete Student Living &amp; Hostel Guide →
          </Link>
        </div>
      </section>

      {/* 4. 24/7 Emergency & Night Medicals Hub */}
      <section aria-labelledby="emergency-heading" className="bg-gradient-to-br from-rose-50 via-white to-amber-50/40 rounded-3xl border border-rose-200/80 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-rose-200/60 pb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-700">
              <ShieldAlert className="w-4 h-4" />
              <span>PIN 411046 Safety Lifeline</span>
            </div>
            <h2 id="emergency-heading" className="text-2xl font-black text-navy mt-1">
              🚨 24/7 Emergency &amp; Night Medicals
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              1-tap emergency calling for Katraj hospitals, police chowki, ambulance, and all-night chemists.
            </p>
          </div>
          <Link
            href="/category/healthcare"
            className="shrink-0 text-xs font-bold px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white transition-colors inline-flex items-center gap-1.5"
          >
            <Stethoscope className="w-3.5 h-3.5" />
            <span>Browse 200+ Clinics &amp; Medicals</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {EMERGENCY_CONTACTS.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-2xl p-4 border border-rose-100 shadow-sm flex flex-col justify-between space-y-3"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-rose-50 text-rose-700">
                  {item.badge}
                </span>
                <h3 className="font-bold text-navy text-sm mt-1.5">{item.name}</h3>
                <p className="text-xs text-gray-500 mt-0.5">{item.note}</p>
              </div>
              <a
                href={`tel:${item.number}`}
                className="w-full py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call {item.display || item.number}</span>
              </a>
            </div>
          ))}
        </div>

        <div className="pt-1 text-xs">
          <Link href="/guides/emergency-medicals-hospitals-katraj" className="font-bold text-rose-700 hover:underline">
            View Full 24-Hour Pharmacies &amp; Trauma Hospitals Directory →
          </Link>
        </div>
      </section>
    </div>
  )
}
