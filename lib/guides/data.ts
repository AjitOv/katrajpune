export interface LocalGuide {
  slug: string
  title: string
  description: string
  publishedDate: string
  updatedDate: string
  category: "Attractions" | "Food" | "Transit" | "Student life" | "Heritage" | "Emergency contacts"
  sources?: { label: string; url: string }[]
  contentHtml: string
}

export const KATRAJ_GUIDES: LocalGuide[] = [
  {
    slug: "rajiv-gandhi-zoo-katraj-guide",
    title: "Visiting Katraj Zoo",
    description: "Find the visitor entrance and know what to check before bringing children, a school group, or someone who needs mobility assistance.",
    publishedDate: "2026-11-01",
    updatedDate: "2026-12-08",
    category: "Attractions",
    sources: [
      { label: "Pune Municipal Corporation zoo ticket portal", url: "https://zooticket.pmc.gov.in/" },
      { label: "Pune District visitor information", url: "https://pune.gov.in/en/tourist-place/rajiv-gandhi-zoological-park-and-wildlife-research-centre-katraj/" },
    ],
    contentHtml: `
      <h2>Which day is Katraj Zoo closed?</h2>
      <p>Katraj Zoo closes on Wednesdays according to the <a href="https://zooticket.pmc.gov.in/">municipal ticket portal</a>. Check the portal for current admission details, especially for a public holiday or a late-afternoon visit. Ask for the last admission time as well as the closing time. </p><h2>Where is the visitor entrance?</h2><p>The zoo is on Pune–Satara Road opposite Katraj Dairy. For a cab, use the visitor entrance of Rajiv Gandhi Zoological Park as the destination instead of the lake.</p>
      <h2>Plan around the people you’re bringing</h2>
      <p>With young children, pick the exhibits they most want to see and allow time for breaks. If anyone needs step-free access or a battery vehicle, ask where boarding happens, how to reserve assistance, and whether it runs on the day you visit. School groups should confirm the booking process and group admission requirements directly with the park.</p>
      <h2>Make the return easier</h2>
      <p>Save your pickup point before entering. If you came by bus, check the return stop and the destination displayed on the bus before boarding. The <a href="/guides/katraj-bus-depot-pmpml-transit-guide">Katraj bus planning guide</a> explains how to check the two ends of a trip. For a meal after your visit, <a href="/directory?category=restaurants&amp;landmark=zoo">compare restaurants by distance from the zoo</a>.</p>
    `,
  },
  {
    slug: "best-misal-in-katraj",
    title: "How to find a misal breakfast in Katraj",
    description: "Shortlist shops near your starting point and know what to ask before heading out for breakfast.",
    publishedDate: "2026-11-03",
    updatedDate: "2026-12-08",
    category: "Food",
    contentHtml: `
      <h2>Where can I find misal near Bharati Vidyapeeth?</h2>
      <p>The directory lists <a href="/business/sampurn-satvik-misal-bharati-vidyapeeth">Sampurn Satvik Misal in Bharati Vidyapeeth</a>. To compare it with other options, <a href="/directory?search=misal&amp;landmark=campus">sort misal listings by distance from campus</a>.</p>
      <p>Open the <a href="/directory?search=misal">directory search for misal</a>. If you’re coming from college, use Bharati Vidyapeeth campus as the starting point in the distance filter. If you’re already on Pune–Satara Road, Katraj Dairy or the zoo may be a better starting point. Check the pin and the street crossing before choosing a shop. A short straight-line distance can still mean a longer walk.</p>
      <h2>Ask before making a special trip</h2>
      <p>Confirm when misal is served and whether it’s still available if you’re visiting later in the day. Ask what comes with a plate, including pav, extra rassa and any charge for refills. If your group prefers different spice levels, ask whether the tarri can be served separately. For takeaway, check whether the farsan and gravy can be packed separately.</p>
      <h2>If the search is too narrow</h2>
      <p>Clear the search and use the restaurants category in your locality. Smaller breakfast counters may appear under a shop name without the word “misal.” Call the shop before leaving and <a href="/contact#report">send us a correction</a> if the listing is outdated.</p>
    `,
  },
  {
    slug: "katraj-bus-depot-pmpml-transit-guide",
    title: "Planning a PMPML trip from Katraj",
    description: "Look up the correct boarding stop and plan transfers for trips to Swargate, Pune Junction and Hinjawadi.",
    publishedDate: "2026-11-05",
    updatedDate: "2026-12-08",
    category: "Transit",
    sources: [
      { label: "PMPML journey planner", url: "https://pmpml.org/journey_plan" },
      { label: "Pune Metro route map", url: "https://www.punemetrorail.org/route-map" },
    ],
    contentHtml: `
      <h2>Which Katraj stop should I enter in the PMPML planner?</h2>
      <p>Enter your nearest named boarding stop and your destination in the <a href="https://pmpml.org/journey_plan">PMPML journey planner</a>. If you’re near the zoo, check results for the stop by the park as well as the Katraj bus stand. Compare the stop names and pins, then check which side of the road you need and where you can cross.</p>
      <h2>Choose the destination with the transfer in mind</h2>
      <ul>
        <li><strong>Swargate:</strong> If you’re continuing by metro or intercity bus, check the walk from your bus drop-off to the correct station entrance or terminal.</li>
        <li><strong>Pune Junction:</strong> Search for the railway station and allow time to find the entrance and platform. If you plan to combine bus and metro, check both legs before leaving.</li>
        <li><strong>Hinjawadi:</strong> Use your office phase, gate, or nearest stop. A result for “Hinjawadi” alone can put you on a bus that ends before your destination.</li>
      </ul>
      <h2>Plan the way back separately</h2>
      <p>Search in reverse for the time you expect to finish. Save the name of the return stop and check the last useful connection before an evening trip. If you’re travelling for a train, exam or appointment, allow time for a missed connection.</p>
    `,
  },
  {
    slug: "student-living-guide-bharati-vidyapeeth-katraj",
    title: "Finding student housing around Katraj and Dhankawadi",
    description: "A viewing checklist and a simple way to compare total costs before paying a hostel or PG deposit.",
    publishedDate: "2026-11-08",
    updatedDate: "2026-12-08",
    category: "Student life",
    sources: [
      { label: "Bharati Vidyapeeth Dhankawadi campus", url: "https://www.bvuniversity.edu.in/campus/pune-dhankawadi-campus" },
      { label: "Bharati Vidyapeeth hostel fees", url: "https://www.bvuniversity.edu.in/hostel-fee-particulars" },
      { label: "Pune Institute of Computer Technology hostel", url: "https://pict.edu/hostel/" },
    ],
    contentHtml: `
      <h2>Use your classroom as the starting point</h2>
      <p>Mark the gate you’ll use at Bharati Vidyapeeth’s Dhankawadi campus or <a href="/business/sctrs-pune-institute-of-computer-technology-katraj-chowk">PICT near Trimurti Chowk</a>. Walk the route from each shortlisted room at the time you would ordinarily leave for class. Check the crossing, street lighting, and the route you would take back after an evening lab.</p>
      <h2>Compare the same costs for every room</h2>
      <p>Add rent, mess or grocery costs, transport, utilities and any laundry charge to get the monthly cost. On a separate line, record the refundable deposit and any one-time fees. If a mess is included, check which meals and days it covers, whether there is service during breaks, and what is charged separately.</p>
      <h2>Ask for the terms in writing</h2>
      <ul>
        <li>Check the deposit refund timeline, notice period, and deductions for leaving before the term ends.</li>
        <li>Ask about curfew, guest rules, water availability, internet access, and where you can study quietly.</li>
        <li>Confirm the room number, sharing arrangement, and payment recipient before transferring money. Get a receipt.</li>
      </ul>
      <p>For campus accommodation, use the institution’s current fee and eligibility information. Ask about room availability and deadlines before relying on a quoted fee.</p>
    `,
  },
  {
    slug: "katraj-lake-peshwa-aqueduct-heritage",
    title: "How the Katraj aqueduct brought water to Pune",
    description: "Read the landscape around Katraj Lake and trace the connection between the old reservoirs and Pune’s historic water supply.",
    publishedDate: "2026-11-10",
    updatedDate: "2026-12-08",
    category: "Heritage",
    sources: [
      { label: "Poona District Gazetteer, waterworks and reservoirs", url: "https://gazetteers.maharashtra.gov.in/cultural.maharashtra.gov.in/english/gazetteer/Poona%20District/Poona-II/agri_motasthal.html" },
      { label: "Poona District Gazetteer, the Katraj aqueduct", url: "https://www.gazetteers.maharashtra.gov.in/cultural.maharashtra.gov.in/english/gazetteer/Poona%20District/places_p.html" },
    ],
    contentHtml: `
      <h2>Start with the height difference</h2>
      <p>The Poona District Gazetteer dates the Katraj reservoir and aqueduct to around 1750, during the rule of Balaji Bajirao. A reservoir at higher ground could feed water north toward Pune by gravity. On a modern map, mark Katraj Lake and the old city to see how far that system had to carry water before Pune had its later municipal supply.</p>
      <h2>What to look for from public paths</h2>
      <p>Think about where water was stored, where it could leave the reservoir, and where a channel could follow the slope. Much of the story is underground. Use the Gazetteer to learn about the water route and respect current signs or barriers around the lake. Ask the site operator about access before planning a heritage visit.</p>
      <h2>Connect it to the city</h2>
      <p>The Gazetteer describes Parvati Lake as a feeder to the aqueduct. Mark Parvati as a third point between the Katraj reservoirs and the old city to see how the system fit into the wider landscape. Use a modern map for orientation and the historical record for the route itself.</p>
    `,
  },
  {
    slug: "emergency-medicals-hospitals-katraj",
    title: "Emergency and ambulance numbers for Katraj",
    description: "Official emergency contacts and the location details to have ready when calling for help.",
    publishedDate: "2026-11-12",
    updatedDate: "2026-12-08",
    category: "Emergency contacts",
    sources: [
      { label: "Maharashtra disaster management authority helplines", url: "https://sdma.maharashtra.gov.in/en/faqs/" },
      { label: "Maharashtra National Health Mission ambulance service", url: "https://nhm.maharashtra.gov.in/en/scheme/maharashtra-emergency-medical-services-mems/" },
      { label: "Pune district helpline directory", url: "https://pune.gov.in/en/helpline/" },
    ],
    contentHtml: `
      <h2>Call for urgent help</h2>
      <ul>
        <li><strong><a href="tel:112">112</a></strong> — India’s emergency response number for police, fire and medical emergencies.</li>
        <li><strong><a href="tel:108">108</a></strong> — Maharashtra’s emergency ambulance service, available around the clock.</li>
      </ul>
      <h2>Describe where you are</h2>
      <p>Give the building or road name, the nearest junction, and the best entrance for the responding team. Near Katraj Chowk or Pune–Satara Road, mention the side of the road and a visible landmark. If you’re inside a campus or housing society, give the gate number and keep your phone available for a callback.</p>
      <h2>Check routine care separately</h2>
      <p>For a routine appointment or pharmacy visit, call the provider directly before travelling to confirm hours, location, and whether the service or medicine you need is available.</p>
    `,
  },
]
