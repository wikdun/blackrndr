/* ==========================================================================
   BLACK RNDR PORTFOLIO WEBSITE - APPLICATION CONTROLLER (ZERO DEPENDENCIES)
   ========================================================================== */

(() => {
  "use strict";

  document.documentElement.classList.add("br-has-js");

  const WHATSAPP_PHONE = "6283174998565";
  const STUDIO_EMAIL = "blackcompany3d@gmail.com";
  const YOUTUBE_SHOWREEL_ID = "kzJMCAqHCa0";

  /* 1. Curated Whitelisted Non-NDA Portfolio Archive (8 Public Projects) */
  const PROJECTS = [
    {
      id: "villa-cepaka-b",
      title: "Villa Cepaka B",
      year: "2025",
      category: "villa",
      location: "Cepaka, Tabanan, Bali",
      images: [
        "./assets/projects/cepaka-b-01.jpg",
        "./assets/projects/cepaka-b-02.jpg",
        "./assets/projects/cepaka-b-03.jpg",
        "./assets/projects/cepaka-b-04.jpg"
      ],
      videoUrl: "https://drive.google.com/drive/folders/1IPunFe1XlMyNXo4Yiw2twE2mPdNJejv0",
      deliverables: {
        en: "Double-Height Timber Gable Exterior, Kitchen, Living & Upper Suite Package",
        id: "Fasad Atap Pelana Kayu Dua Lantai, Dapur, Ruang Keluarga & Kamar Utama"
      },
      decision: {
        en: "Locked double-height glazing mullions, overhanging tropical planter eaves, and warm timber ceiling soffits across 15 coordinated camera views.",
        id: "Mengunci proporsi kusen kaca dua lantai, tanaman gantung pada tritisan balkon, dan plafon kayu hangat di 15 sudut kamera."
      }
    },
    {
      id: "tony-villa",
      title: "Tony Villa Bali",
      year: "2025",
      category: "villa",
      location: "Bali, Indonesia",
      images: [
        "./assets/projects/tony-villa-01.jpg",
        "./assets/projects/tony-villa-02.jpg",
        "./assets/projects/tony-villa-03.jpg"
      ],
      videoUrl: "https://drive.google.com/drive/folders/1P32piv9P3My5pujQZ_c2fpM03aKaIw7z",
      deliverables: {
        en: "Board-Formed Concrete Twilight Exterior, Daylight Massing Stills & 3D Walkthrough",
        id: "Eksterior Senja Beton Ekspos, Studi Cahaya Siang & Video Walkthrough 3D"
      },
      decision: {
        en: "Balanced raw board-formed concrete planes against warm 2700K recessed interior illumination for both twilight and clear daylight approvals.",
        id: "Menyeimbangkan bidang beton ekspos terhadap pendaran lampu interior 2700K pada suasana senja maupun siang hari."
      }
    },
    {
      id: "christian-villa",
      title: "Christian Villa Bali",
      year: "2025",
      category: "villa",
      location: "Bali, Indonesia",
      images: [
        "./assets/projects/christian-villa-01.jpg",
        "./assets/projects/christian-villa-02.jpg",
        "./assets/projects/christian-villa-03.jpg"
      ],
      videoUrl: "",
      deliverables: {
        en: "Warm Minimalist Courtyard Villa Exterior, Living Pavilion & Material Studies",
        id: "Eksterior Villa Courtyard Minimalis Hangat, Ruang Keluarga & Studi Material"
      },
      decision: {
        en: "Aligned architect, contractor, and owner on natural limestone plaster, warm timber joinery, and tropical courtyard daylighting before fit-out.",
        id: "Menyelaraskan arsitek, kontraktor, dan pemilik pada tekstur batu alam, kayu hangat, dan pencahayaan alami courtyard sebelum pengerjaan interior."
      }
    },
    {
      id: "sekaca-villa",
      title: "Sekaca Villa Bali",
      year: "2025",
      category: "villa",
      location: "Kuta, Bali",
      images: [
        "./assets/projects/sekaca-villa-01.jpg"
      ],
      videoUrl: "",
      deliverables: {
        en: "Triple-Gable Tropical Villa Facade, Timber Gates & Evening Elevation Study",
        id: "Fasad Villa Tropis Tiga Pelana, Gerbang Kayu & Studi Tampak Depan"
      },
      decision: {
        en: "Tested triple-gable roofline rhythm, tall black-framed glazing, timber ceiling soffits, and perimeter wall lighting across a compact urban Kuta site.",
        id: "Menguji irama atap tiga pelana, bukaan kaca tinggi berbingkai hitam, plafon kayu hangat, serta pencahayaan dinding pagar di lahan Kuta."
      }
    },
    {
      id: "guest-house-dalung",
      title: "Guest House Dalung",
      year: "2026",
      category: "hospitality",
      location: "Dalung, Badung, Bali",
      images: [
        "./assets/projects/dalung-01.jpg",
        "./assets/projects/dalung-02.jpg",
        "./assets/projects/dalung-03.jpg"
      ],
      videoUrl: "https://drive.google.com/drive/folders/17wbeoyNkaYhcfGtJzZBy0eoazoPSBBds",
      deliverables: {
        en: "Riverfront Boutique Exterior, Rattan Suite Interiors & 3D Walkthrough Video",
        id: "Eksterior Guest House Tepi Sungai, Interior Kamar Rotan & Video Walkthrough 3D"
      },
      decision: {
        en: "Aligned multi-bay balcony proportions, custom rattan millwork, and pool terrace circulation for boutique hospitality pre-leasing.",
        id: "Memastikan proporsi deretan balkon, detail furnitur rotan, dan sirkulasi teras kolam renang untuk kebutuhan pemasaran hospitality."
      }
    },
    {
      id: "dari-rahime-cube",
      title: "Dari: Rahime Cube",
      year: "2025",
      category: "hospitality",
      location: "Bali / Tulum Series",
      images: [
        "./assets/projects/rahime-cube-01.jpg",
        "./assets/projects/rahime-cube-02.jpg",
        "./assets/projects/rahime-cube-03.jpg",
        "./assets/projects/rahime-cube-04.jpg"
      ],
      videoUrl: "https://drive.google.com/drive/folders/1lPYdxWn61vwdHKYCyvpwFT-jylM-5JHh",
      deliverables: {
        en: "4m Archway Courtyard (Day & Night), Skylight Bathroom, Suite Stills & Walkthrough",
        id: "Courtyard Lengkung 4m (Siang & Malam), Kamar Mandi Skylight, Kamar Tidur & Video"
      },
      decision: {
        en: "Tested identical camera geometry across harsh tropical noon and 2700K architectural night lighting around the signature semicircular archway.",
        id: "Menguji geometri bukaan lengkung 4 meter pada terik matahari siang serta pencahayaan malam 2700K dari titik kamera yang sama."
      }
    },
    {
      id: "unit-a-kerobokan",
      title: "Unit A: Kerobokan Courtyard Residence",
      year: "2026",
      category: "villa",
      location: "Kerobokan, Badung, Bali",
      images: [
        "./assets/projects/kerobokan-01.jpg",
        "./assets/projects/kerobokan-02.jpg",
        "./assets/projects/kerobokan-03.jpg"
      ],
      videoUrl: "",
      deliverables: {
        en: "Contemporary Balinese Residence Exterior, Carved Stone Gate & Streetscape Stills",
        id: "Eksterior Hunian Bali Kontemporer, Gerbang Batu Ukir & Tampak Jalan Siang Hari"
      },
      decision: {
        en: "Verified street-facing angkul-angkul gate proportions, natural paras stone relief, and roofline pitch directly from SketchUp working files.",
        id: "Memvalidasi proporsi gerbang angkul-angkul, detail batu paras, dan kemiringan atap langsung dari model kerja SketchUp."
      }
    },
    {
      id: "sako-masterplan",
      title: "Sako Residence / ParkLane Royal Estate",
      year: "2025",
      category: "masterplan",
      location: "Palembang, South Sumatra",
      images: [
        "./assets/projects/sako-masterplan-01.jpg",
        "./assets/projects/sako-masterplan-02.jpg",
        "./assets/projects/sako-masterplan-03.jpg",
        "./assets/projects/sako-masterplan-04.jpg"
      ],
      videoUrl: "",
      deliverables: {
        en: "Bird's-Eye Residential Estate Masterplan, Main Boulevard Gate, Type 68 & 108 Units",
        id: "Masterplan Udara Kawasan Hunian, Gerbang Utama Boulevard, Unit Tipe 68 & 108"
      },
      decision: {
        en: "Mapped estate-wide road hierarchy, green pocket distribution, main gate arrival, and unit facade typologies into one sales package.",
        id: "Memetakan hierarki jalan kawasan, ruang terbuka hijau, gerbang utama, dan variasi tipe rumah dalam satu paket pemasaran developer."
      }
    }
  ];

  /* 2. Before / After Comparison Studies */
  const COMPARE_STUDIES = {
    wireframe: {
      beforeSrc: "./assets/projects/compare-cepaka-wireframe.jpg",
      afterSrc: "./assets/projects/compare-cepaka-final.jpg",
      en: {
        btn: "01 Clay & Wireframe",
        beforeBadge: "Massing & Wireframe",
        afterBadge: "Final Render",
        caption: "Villa Cepaka B, Tabanan · Double-height timber gable facade"
      },
      id: {
        btn: "01 Massa 3D & Wireframe",
        beforeBadge: "Model 3D & Wireframe",
        afterBadge: "Render Final",
        caption: "Villa Cepaka B, Tabanan · Fasad atap pelana kayu dua lantai"
      }
    },
    lighting: {
      beforeSrc: "./assets/projects/rahime-cube-01.jpg",
      afterSrc: "./assets/projects/rahime-cube-02.jpg",
      en: {
        btn: "02 Daylight vs 2700K Dusk",
        beforeBadge: "Daylight Azimuth",
        afterBadge: "2700K Dusk",
        caption: "Dari: Rahime Cube · Same-camera daylight to night calibration"
      },
      id: {
        btn: "02 Siang vs Malam 2700K",
        beforeBadge: "Siang Tropis",
        afterBadge: "Malam 2700K",
        caption: "Dari: Rahime Cube · Kalibrasi siang ke malam dari kamera yang sama"
      }
    }
  };

  /* 3. Bilingual Copy Dictionary (EN + Anti-Translationese ID, Zero Em-Dash) */
  const COPY = {
    en: {
      meta: {
        title: "BLACK RNDR | Architectural 3D Visualization Partner in Bali",
        description: "Selected 2025/2026 architectural stills, 4K walkthrough films, and CAD-accurate visualization studies produced in Bali for contractors, architects, and developers worldwide."
      },
      nav: {
        sublabel: "Bali · 3D Studio",
        work: "Selected Works",
        accuracy: "CAD Accuracy",
        pillars: "Why Partner",
        services: "Services",
        process: "Process",
        faq: "FAQ",
        contact: "Contact",
        cta: "Start a Brief"
      },
      hero: {
        overline: "Denpasar, Bali · 8.65° S · Architectural 3D Visualization",
        serifHeadline: "Architectural Clarity, Rendered True",
        subBody: "CAD-accurate 4K stills and walkthrough films produced in Bali for contractors, architects, and boutique developers worldwide.",
        primaryCta: "Start a Brief",
        secondaryCta: "Watch Showreel",
        plateCaption: "Tony Villa Bali · Twilight Study",
        playReel: "Play Reel",
        showreelCaption: "Official Studio Showreel (3D Archviz, Walkthroughs & Commercial Motion)",
        kpis: [
          { value: "90+", label: "2025/2026 Archived Projects" },
          { value: "7+ Yrs", label: "3D Visualization Experience" },
          { value: "4-Point", label: "Mandatory Visual QC Gate" },
          { value: "3x", label: "Included Minor Revisions" }
        ]
      },
      work: {
        overline: "01 · Selected Works (2025/2026)",
        titleLead: "Selected Architectural",
        titleAccent: "& Commercial Works",
        intro: "Whitelisted non-NDA projects delivered for contractors, design-build firms, architects, and hospitality developers across Bali, Indonesia, and international markets.",
        filters: {
          all: "All Works",
          villa: "Villa & Residential",
          hospitality: "Hospitality & Resort",
          masterplan: "Masterplan"
        },
        qcBadge: "4-Point QC Verified",
        viewCase: "Inspect",
        watchVideo: "Watch Walkthrough Video",
        requestSimilar: "Brief a Similar Scope",
        plateSingle: "plate",
        platePlural: "plates",
        videoTag: "Video",
        modalSpecs: "Project Metadata",
        modalLocation: "Location",
        modalYear: "Year",
        modalCategory: "Typology",
        modalDeliverables: "Deliverables",
        modalDecisionLabel: "Architectural Focus"
      },
      accuracy: {
        overline: "02 · CAD Accuracy",
        titleLead: "True to Your Drawings,",
        titleAccent: "Calibrated for Tropical Light",
        intro: "Drag the handle to compare raw architectural geometry against physically calibrated sunlight, water depth, and honest surface materials.",
        beforeBadge: "Massing & Wireframe",
        afterBadge: "Final Render",
        sliderAria: "Compare raw architectural geometry against final photorealistic render",
        callouts: [
          {
            code: "+0.00 FFL · Geometry",
            title: "Exact Floor Levels & Proportions",
            body: "Roof overhangs, window mullions, and stair risers follow your DWG elevations and SketchUp model to the millimeter."
          },
          {
            code: "2700K · Exposure",
            title: "Balanced Tropical Sun & Interior Glow",
            body: "Natural solar azimuth paired with warm interior lighting, keeping courtyard views crisp without blown-out glass."
          },
          {
            code: "PBR · Materiality",
            title: "Honest Stone, Timber & Foliage",
            body: "Calibrated limestone roughness, natural teak grain, realistic pool refraction, and layered tropical planting."
          }
        ]
      },
      pillars: {
        overline: "03 · Studio Partners",
        statement: "Good visuals align owners before construction starts, absorb multi-view presentation deadlines, and keep your team focused on billable architecture.",
        items: [
          {
            index: "01",
            audience: "Contractors & Design-Build",
            title: "Lock Owner Sign-Off Before Site Work",
            body: "Test 2700K evening lighting, teak soffit junctions, and Bali stone textures in 3D before SPK so owners stop reopening decisions mid-build.",
            proof: "Prevents mid-build material rework"
          },
          {
            index: "02",
            audience: "Architecture & Interior Studios",
            title: "Absorb Multi-View Presentation Deadlines",
            body: "When internal renderers are booked or tender dates overlap, we step into your SketchUp, Revit, or DWG workflow with consistent framing.",
            proof: "Clean SketchUp, Revit & DWG handoff"
          },
          {
            index: "03",
            audience: "Boutique Property Developers",
            title: "Launch Off-Plan Pre-Sales With Clarity",
            body: "Turn approved DWG drawings into investor-ready hero stills, aerial views, and 4K villa walkthroughs for international off-plan buyers.",
            proof: "16:9 decks and 9:16 reels from one scene"
          },
          {
            index: "04",
            audience: "Overseas & White-Label Partners",
            title: "Confidential White-Label Overflow",
            body: "Operate under strict NDA. You keep full client ownership while we deliver structured clay previews, clean revisions, and final 4K plates.",
            proof: "100% unwatermarked NDA protection"
          }
        ]
      },
      services: {
        overline: "04 · Services & SLA",
        titleLead: "Structured Production Scopes",
        titleAccent: "With Predictable Delivery Windows",
        intro: "Every scope starts with a technical file check so turnaround dates and revision gates stay realistic from day one.",
        selectScope: "Select in Brief",
        cards: [
          {
            index: "01",
            title: "Exterior & Interior Still Renders",
            sla: "5 to 10 working days",
            specs: ["10 to 20 high-res views (Full HD / 4K)", "Daylight, golden hour & 2700K dusk moods", "Human 1.6m eye-level & architectural framing"],
            delivIndex: 0
          },
          {
            index: "02",
            title: "3D Walkthrough & Pre-Sales Animation",
            sla: "14 to 20 working days",
            specs: ["30s to 120s smooth 4K camera sequences", "16:9 presentation master + 9:16 vertical cut", "Bundled with 10 to 20 coordinated still renders"],
            delivIndex: 1
          },
          {
            index: "03",
            title: "Masterplan, Aerial & 360 Panorama",
            sla: "14 to 21 working days",
            specs: ["Bird's-eye site context & topography", "3D architectural floorplans & unit types", "Interactive 360 panorama views for investors"],
            delivIndex: 3
          },
          {
            index: "04",
            title: "Monthly Studio Overflow Partner",
            sla: "Weekly milestone drops",
            specs: ["Dedicated recurring production queue", "Calibrated to your studio LUT & standards", "Strict white-label NDA with zero fixed overhead"],
            delivIndex: 4
          }
        ],
        guardrail: "Included in every scope: up to 3 minor revision rounds, full usage rights upon final settlement, strict NDA confidentiality, and 90-day secure working-file archive. Schedule confirmed after 24-hour file check."
      },
      checklist: {
        badge: "2027 Studio Resources",
        title: "Pre-Construction 3D Audit Checklist & Studio SLA",
        desc: "Download our 7-point Bali villa 3D & lighting inspection sheet or our 2027 white-label turnaround card before locking your tender visuals.",
        ctaChecklist: "7-Point 3D Checklist (PDF) ↗",
        ctaSla: "2027 Capabilities & SLA (PDF) ↗"
      },
      process: {
        overline: "05 · Production Pipeline",
        titleLead: "Four Controlled Stages,",
        titleAccent: "Zero Last-Minute Surprises",
        intro: "No frame reaches your client or investor deck until it clears our internal 4-Point Visual Quality Control inspection.",
        steps: [
          {
            num: "01",
            title: "File & Scope Check",
            body: "Send your SketchUp/Revit model or DWG drawings, moodboard, and view list. We verify file readiness and confirm schedule windows within 24 hours.",
            gate: "24h technical audit"
          },
          {
            num: "02",
            title: "3D Massing & Camera Lock",
            body: "We assemble the architectural scene and share draft camera angles (1.6m eye-level and aerials) so you approve framing before shader work.",
            gate: "Geometry & framing sign-off"
          },
          {
            num: "03",
            title: "Lighting, Materials & 3x Review",
            body: "We calibrate sun direction, interior Kelvin temperatures, and surface textures, refining details through up to 3 structured minor revision rounds.",
            gate: "Up to 3x minor revisions"
          },
          {
            num: "04",
            title: "4-Point QC & Final 4K Delivery",
            body: "After passing Project Lead quality inspection, final high-resolution stills and 4K video masters are delivered in an organized Google Drive archive.",
            gate: "4K release + 90-day archive"
          }
        ],
        qcTitle: "Mandatory 4-Point Visual QC Checklist",
        qcSub: "Verified by our Project Lead before every client release",
        qcItems: [
          { tag: "01", title: "Lighting & Exposure Balance" },
          { tag: "02", title: "Honest PBR Materials & Bali Foliage" },
          { tag: "03", title: "1.6m Eye-Level & 2-Point Verticals" },
          { tag: "04", title: "100% CAD & Revision Alignment" }
        ]
      },
      faq: {
        overline: "06 · Partner FAQ",
        titleLead: "Practical Answers for",
        titleAccent: "Project Managers & Principals",
        items: [
          {
            q: "What files do we need to share to start a scope check?",
            a: "Ideally a 3D model (.skp, .rvt, .fbx, or .3ds) or 2D AutoCAD/PDF architectural drawings (plans, elevations, sections), plus a basic material reference board and target camera count. If you only have 2D CAD drawings, our team can handle full 3D architectural modeling as part of the scope."
          },
          {
            q: "How do you scope timelines for new projects?",
            a: "Turnaround scales by building footprint and view count: typically 5 to 10 working days for still render sets, and 14 to 20 working days for combined still and 4K walkthrough scopes. Share your model or drawings for an exact schedule check."
          },
          {
            q: "How do revisions work without derailing our presentation deadline?",
            a: "Every standard scope includes up to 3 rounds of minor revisions covering material tweaks, lighting mood, foliage, and furniture styling. Because we lock camera angles and 3D geometry early in Step 02, late structural surprises are avoided."
          },
          {
            q: "Can BLACK RNDR operate white-label under NDA for our firm?",
            a: "Yes. Many of our partners are contractors, design-build studios, and overseas architecture practices. We sign strict NDAs, deliver unwatermarked master files for your client decks, and never publish NDA projects on our website or social channels."
          },
          {
            q: "Who owns the usage rights, and how long do you store working files?",
            a: "Full commercial and presentation rights transfer to you upon final settlement. We keep a secure backup of all working scenes on our studio servers for 90 days after delivery in case your team needs post-presentation adjustments."
          },
          {
            q: "Can we book recurring monthly capacity instead of scoping project by project?",
            a: "Yes. Our Monthly Studio Overflow Partner arrangement reserves dedicated weekly rendering allocation matched to your studio lighting and color standards, without the fixed overhead of full-time in-house 3D hires."
          }
        ]
      },
      brief: {
        overline: "07 · Project Brief",
        titleLead: "Send Your Model or Drawings",
        titleAccent: "For a 24-Hour Scope Check",
        intro: "Configure your project parameters below to open a structured brief directly on WhatsApp or Email with our Denpasar studio team.",
        localTimeLabel: "Local Studio Time",
        hoursLabel: "Studio Hours",
        slaPrefix: "Estimated window",
        slaSuffix: "3x minor revisions included",
        slaHints: [
          "5 to 10 working days",
          "14 to 20 working days",
          "12 to 18 working days",
          "14 to 21 working days",
          "Weekly milestone drops"
        ],
        fields: {
          name: "Your Name & Studio / Company",
          namePlaceholder: "e.g. Alex Mercer / Studio Kuta",
          role: "Your Role",
          roles: [
            "Contractor / Design-Build",
            "Architecture / Interior Studio",
            "Boutique Property Developer",
            "Overseas White-Label Partner",
            "Property Owner / Investor"
          ],
          projectType: "Project Typology",
          projectTypes: [
            "Villa & Residential",
            "Hospitality & Resort",
            "Commercial & Public",
            "Masterplan / Multi-Unit Estate"
          ],
          fileStatus: "Current File Readiness",
          fileStatuses: [
            "3D Model Ready (.skp / .rvt / .fbx)",
            "2D CAD / PDF Drawings Ready",
            "Concept Sketches & Moodboard Only"
          ],
          deliverables: "Deliverables Needed",
          deliverableOptions: [
            "Exterior & Interior 4K Stills",
            "Full Package (15-20 Stills + 4K Walkthrough)",
            "3D Walkthrough Animation Only",
            "Masterplan / Aerial / 360 Panorama",
            "Monthly Studio Overflow Retainer"
          ],
          area: "Approximate Building Scale",
          areas: [
            "Under 100 m2",
            "100 to 200 m2",
            "200 to 400 m2",
            "Over 400 m2 / Multi-Villa Estate",
            "Custom View List"
          ],
          timeline: "Target Presentation / Launch Window",
          timelines: [
            "Urgent (Within 14 Days)",
            "2 to 4 Weeks",
            "1 to 2 Months",
            "Flexible / Planning Stage"
          ],
          notes: "Project Location, Drive Link, or Key Decisions to Lock",
          notesPlaceholder: "e.g. 3BR villa in Bingin, SketchUp model ready on Drive, owner material sign-off next month..."
        },
        previewLabel: "Preview formatted brief",
        submitWa: "Send Brief via WhatsApp",
        submitEmail: "Send Brief via Email",
        copyBtn: "Copy Brief",
        copiedToast: "Brief copied to clipboard.",
        addressLabel: "Bali Studio",
        addressValue: "Jl. Sekar Jepun V No.23, Kesiman Kertalangu, Denpasar Timur, Bali 80237, Indonesia",
        hoursValue: "Mon to Sat, 09:00 to 18:00 WITA (GMT+8)",
        waTemplateIntro: "Hello BLACK RNDR team, we would like to request a 24-hour scope & schedule check:"
      },
      footer: {
        tagline: "Make your design look real. External 3D visualization partner for contractors, architects, and property developers.",
        channelsLabel: "Studio Channels",
        mapsLink: "Open Studio in Google Maps ↗",
        showreelLink: "Showreel",
        backTop: "Back to top ↑",
        rights: "2026 BLACK RNDR Studio. All portfolio works shown with permission."
      }
    },

    id: {
      meta: {
        title: "BLACK RNDR | Partner Visualisasi Arsitektur 3D di Bali",
        description: "Galeri karya pilihan 2025/2026 berupa foto render 4K, film walkthrough, dan studi pencahayaan tropis dari studio kami di Bali untuk kontraktor, arsitek, serta developer."
      },
      nav: {
        sublabel: "Bali · Studio 3D",
        work: "Portofolio",
        accuracy: "Akurasi CAD",
        pillars: "Keunggulan B2B",
        services: "Layanan",
        process: "Alur Kerja",
        faq: "Tanya Jawab",
        contact: "Kontak",
        cta: "Kirim Brief"
      },
      hero: {
        overline: "Denpasar, Bali · 8.65° S · Visualisasi Arsitektur 3D",
        serifHeadline: "Visual Arsitektur Presisi & Nyata",
        subBody: "Foto render 4K dan video walkthrough sesuai gambar kerja, diproduksi di Bali untuk kontraktor, arsitek, serta developer properti.",
        primaryCta: "Kirim Brief Proyek",
        secondaryCta: "Putar Showreel",
        plateCaption: "Tony Villa Bali · Studi Senja",
        playReel: "Putar Reel",
        showreelCaption: "Showreel Resmi Studio (Visualisasi Arsitektur 3D, Walkthrough & Komersial)",
        kpis: [
          { value: "90+", label: "Proyek Terdata 2025/2026" },
          { value: "7+ Thn", label: "Pengalaman Render & Animasi 3D" },
          { value: "4-Point", label: "Standar Audit Visual QC" },
          { value: "3x", label: "Kuota Revisi Minor Gratis" }
        ]
      },
      work: {
        overline: "01 · Portofolio Pilihan (2025/2026)",
        titleLead: "Proyek Arsitektur",
        titleAccent: "& Komersial Pilihan",
        intro: "Rangkaian proyek non-NDA yang telah kami selesaikan bersama kontraktor, studio design-build, arsitek, dan developer di Bali, nasional, hingga klien internasional.",
        filters: {
          all: "Semua Proyek",
          villa: "Villa & Residensial",
          hospitality: "Hospitality & Resort",
          masterplan: "Masterplan"
        },
        qcBadge: "Lulus Audit 4-Point QC",
        viewCase: "Lihat Detail",
        watchVideo: "Putar Video Walkthrough",
        requestSimilar: "Tanyakan Lingkup Serupa",
        plateSingle: "foto",
        platePlural: "foto",
        videoTag: "Video",
        modalSpecs: "Informasi Proyek",
        modalLocation: "Lokasi",
        modalYear: "Tahun",
        modalCategory: "Tipologi",
        modalDeliverables: "Output Kerja",
        modalDecisionLabel: "Fokus Arsitektural"
      },
      accuracy: {
        overline: "02 · Akurasi CAD",
        titleLead: "Mengikuti Gambar Kerja,",
        titleAccent: "Terkalibrasi Cahaya Tropis",
        intro: "Geser garis pembanding untuk melihat transisi dari model 3D mentah menuju bayangan matahari, kedalaman air kolam, dan tekstur material yang jujur.",
        beforeBadge: "Model 3D & Wireframe",
        afterBadge: "Render Final",
        sliderAria: "Bandingkan model geometri awal dengan hasil render fotorealistik akhir",
        callouts: [
          {
            code: "+0.00 FFL · Geometri",
            title: "Elevasi & Proporsi Presisi",
            body: "Lebar tritisan atap, kusen bukaan kaca, hingga tinggi anak tangga mengikuti ukuran DWG dan model SketchUp Anda secara presisi."
          },
          {
            code: "2700K · Pencahayaan",
            title: "Keseimbangan Cahaya Alami & Lampu Ruang",
            body: "Arah matahari tropis dipadukan dengan lampu hangat 2700K sehingga area luar tetap jelas tanpa membuat kaca terlihat putih pecah."
          },
          {
            code: "PBR · Materialitas",
            title: "Kejujuran Tekstur Batu, Kayu & Lanskap",
            body: "Kekasaran batu kapur, serat kayu jati, pantulan air kolam renang, serta kerapatan tanaman tropis Bali tampil sesuai spesifikasi material."
          }
        ]
      },
      pillars: {
        overline: "03 · Keunggulan B2B",
        statement: "Visual yang tepat menyamakan persepsi owner sebelum konstruksi dimulai, menjaga tenggat presentasi multi-view, dan membuat tim Anda tetap fokus pada desain.",
        items: [
          {
            index: "01",
            audience: "Kontraktor & Design-Build",
            title: "Kunci Persetujuan Owner Sebelum SPK",
            body: "Uji lampu 2700K, sambungan plafon jati, dan batu paras langsung di 3D sebelum SPK agar owner tidak mengubah material saat tukang bekerja.",
            proof: "Mencegah bongkar ulang di lapangan"
          },
          {
            index: "02",
            audience: "Studio Arsitektur & Interior",
            title: "Atasi Antrean View Saat Deadline Mepet",
            body: "Saat tim internal penuh atau jadwal tender bertumpuk, kami masuk ke alur file SketchUp, Revit, atau DWG Anda dengan framing yang konsisten.",
            proof: "Integrasi rapi SketchUp, Revit & DWG"
          },
          {
            index: "03",
            audience: "Developer Properti & Villa",
            title: "Siapkan Materi Pre-Sales Sejak Tahap Gambar",
            body: "Ubah denah DWG menjadi render utama, tampilan udara, dan walkthrough 4K agar calon pembeli maupun investor paham sebelum unit dibangun.",
            proof: "Materi 16:9 & Reels 9:16 dari satu scene"
          },
          {
            index: "04",
            audience: "Kemitraan White-Label & NDA",
            title: "Dukungan Produksi Rahasia (White-Label)",
            body: "Gambar kerja dan identitas klien Anda terlindungi NDA penuh. Hubungan owner tetap di tangan Anda, kami siapkan preview hingga file final 4K.",
            proof: "File bersih tanpa watermark + NDA"
          }
        ]
      },
      services: {
        overline: "04 · Layanan & SLA",
        titleLead: "Pilihan Lingkup Kerja",
        titleAccent: "Dengan Jadwal Pengiriman Terukur",
        intro: "Setiap proyek diawali pengecekan berkas kerja dan antrean studio agar estimasi jadwal kirim benar-benar realistis sejak hari pertama.",
        selectScope: "Pilih ke Brief",
        cards: [
          {
            index: "01",
            title: "Render Foto Eksterior & Interior",
            sla: "5 sampai 10 hari kerja",
            specs: ["10 s/d 20 sudut pandang resolusi tinggi (4K)", "Suasana siang, matahari sore & malam 2700K", "Komposisi sudut pandang manusia (1.6m)"],
            delivIndex: 0
          },
          {
            index: "02",
            title: "Video Walkthrough & Paket Pre-Sales",
            sla: "14 sampai 20 hari kerja",
            specs: ["Animasi kamera halus durasi 30-120 detik", "Format presentasi 16:9 & vertikal 9:16", "Termasuk 10 s/d 20 foto render terkoordinasi"],
            delivIndex: 1
          },
          {
            index: "03",
            title: "Masterplan, Udara & Panorama 360",
            sla: "14 sampai 21 hari kerja",
            specs: ["Bird's-eye view kawasan & kontur lahan", "Denah lantai 3D & variasi tipe unit", "Tur interaktif 360 derajat untuk investor"],
            delivIndex: 3
          },
          {
            index: "04",
            title: "Partner Overflow Studio Bulanan",
            sla: "Pengiriman mingguan",
            specs: ["Alokasi antrean produksi rutin terdedikasi", "Menyesuaikan standar warna & cahaya studio Anda", "Kerahasiaan white-label NDA tanpa biaya tetap"],
            delivIndex: 4
          }
        ],
        guardrail: "Termasuk di setiap paket: maksimal 3x revisi minor gratis, hak pakai penuh setelah pelunasan, kerahasiaan NDA, dan arsip file kerja aman selama 90 hari. Jadwal pasti dikonfirmasi 24 jam setelah cek file."
      },
      checklist: {
        badge: "Dokumen Gratis 2027",
        title: "Checklist Audit 3D Pra-Konstruksi & SLA Studio",
        desc: "Unduh lembar pemeriksaan 7 poin visual & pencahayaan villa Bali atau kartu estimasi waktu white-label 2027 sebelum mengunci materi tender Anda.",
        ctaChecklist: "Checklist 3D 7 Poin (PDF) ↗",
        ctaSla: "Kapabilitas & SLA 2027 (PDF) ↗"
      },
      process: {
        overline: "05 · Alur Produksi",
        titleLead: "Empat Tahap Terkontrol,",
        titleAccent: "Bebas Kejutan Saat Deadline",
        intro: "Tidak ada satu pun gambar yang dikirim ke meja klien Anda sebelum melewati pemeriksaan internal 4-Point Visual QC.",
        steps: [
          {
            num: "01",
            title: "Cek File & Lingkup Kerja",
            body: "Kirimkan model SketchUp/Revit atau gambar kerja DWG, referensi material, dan daftar view. Kami memeriksa kesiapan file dan mengonfirmasi jadwal dalam 24 jam.",
            gate: "Audit teknis 24 jam"
          },
          {
            num: "02",
            title: "Kunci Massa 3D & Sudut Kamera",
            body: "Tim kami menyusun geometri bangunan dan mengirimkan draf sudut kamera (tinggi mata 1.6m maupun udara) agar komposisi disepakati sejak awal.",
            gate: "Kunci geometri & framing"
          },
          {
            num: "03",
            title: "Pencahayaan, Material & 3x Revisi",
            body: "Kami mengatur arah matahari, lampu hangat interior, serta detail tekstur, lalu menyempurnakannya melalui maksimal 3 putaran revisi minor.",
            gate: "Maksimal 3x revisi minor"
          },
          {
            num: "04",
            title: "Audit 4-Point QC & Serah Terima 4K",
            body: "Setelah lulus pemeriksaan Project Lead, seluruh foto resolusi tinggi dan video 4K diserahkan rapi melalui folder Google Drive proyek.",
            gate: "Serah terima 4K + arsip 90 hari"
          }
        ],
        qcTitle: "Standar Wajib Audit Visual 4-Point QC",
        qcSub: "Diperiksa langsung oleh Project Lead sebelum dikirim ke Anda",
        qcItems: [
          { tag: "01", title: "Arah Matahari & Eksposur Seimbang" },
          { tag: "02", title: "Kejujuran Material PBR & Tanaman Bali" },
          { tag: "03", title: "Tinggi Mata 1.6m & Garis Vertikal Tegak" },
          { tag: "04", title: "100% Sesuai Gambar CAD & Catatan Revisi" }
        ]
      },
      faq: {
        overline: "06 · Pertanyaan Umum B2B",
        titleLead: "Jawaban Praktis untuk",
        titleAccent: "Kontraktor, PM & Arsitek Prinsipal",
        items: [
          {
            q: "File apa saja yang perlu kami kirim untuk mulai cek jadwal dan lingkup kerja?",
            a: "Idealnya file 3D (.skp, .rvt, .fbx, atau .3ds) atau gambar kerja 2D AutoCAD/PDF (denah, tampak, potongan), ditambah referensi suasana/material dan perkiraan jumlah sudut pandang. Jika baru tersedia gambar 2D CAD, tim kami siap mengerjakan pemodelan 3D dari awal."
          },
          {
            q: "Berapa lama estimasi pengerjaan untuk proyek baru?",
            a: "Durasi pengerjaan menyesuaikan luas bangunan dan jumlah sudut pandang: rata-rata 5 sampai 10 hari kerja untuk paket foto render, dan 14 sampai 20 hari kerja untuk paket foto sekaligus video walkthrough 4K. Kirimkan file kerja Anda untuk kepastian jadwal."
          },
          {
            q: "Bagaimana aturan revisi agar jadwal presentasi ke owner tidak molor?",
            a: "Setiap paket mencakup maksimal 3 putaran revisi minor gratis untuk penyesuaian material, suasana lampu, lanskap, dan furnitur pendukung. Karena sudut kamera dan bentuk bangunan sudah dikunci pada Tahap 02, jadwal presentasi tetap terjaga."
          },
          {
            q: "Apakah BLACK RNDR bisa bekerja sistem white-label dengan perjanjian NDA?",
            a: "Bisa sepenuhnya. Mayoritas mitra kami adalah kontraktor, studio design-build, dan biro arsitektur. Kami menandatangani NDA, menyerahkan file bersih tanpa watermark studio kami untuk presentasi Anda, dan tidak pernah mengunggah proyek berstatus NDA ke publik."
          },
          {
            q: "Siapa pemegang hak pakai visual akhir dan berapa lama file kerja disimpan?",
            a: "Hak pakai presentasi dan komersial berpindah sepenuhnya kepada Anda setelah pelunasan selesai. Seluruh file kerja kami simpan dengan aman di server studio selama 90 hari pasca-pengiriman jika sewaktu-waktu tim Anda memerlukan penyesuaian tambahan."
          },
          {
            q: "Apakah tersedia kerja sama retainer bulanan untuk tim dengan proyek rutin?",
            a: "Tersedia. Skema Partner Overflow Bulanan memberikan kuota produksi mingguan terdedikasi yang mengikuti standar warna dan gaya visual studio Anda, jauh lebih efisien dibandingkan menambah beban tetap tim internal."
          }
        ]
      },
      brief: {
        overline: "07 · Brief Proyek",
        titleLead: "Kirim Model atau Gambar Kerja",
        titleAccent: "Untuk Cek Lingkup dalam 24 Jam",
        intro: "Pilih detail kebutuhan proyek Anda di bawah ini untuk membuat pesan brief rapi yang langsung terhubung ke WhatsApp atau Email tim studio kami di Denpasar.",
        localTimeLabel: "Waktu Studio Bali",
        hoursLabel: "Jam Operasional",
        slaPrefix: "Estimasi pengerjaan",
        slaSuffix: "termasuk 3x revisi minor gratis",
        slaHints: [
          "5 sampai 10 hari kerja",
          "14 sampai 20 hari kerja",
          "12 sampai 18 hari kerja",
          "14 sampai 21 hari kerja",
          "Pengiriman mingguan rutin"
        ],
        fields: {
          name: "Nama Anda & Nama Studio / Perusahaan",
          namePlaceholder: "Contoh: Pak Hendra / PT Bali Karya Konstruksi",
          role: "Peran Tim Anda",
          roles: [
            "Kontraktor / Design-Build",
            "Studio Arsitektur / Interior",
            "Developer Properti",
            "Partner Studio Luar Negeri (White-Label)",
            "Pemilik Villa / Investor"
          ],
          projectType: "Jenis Proyek",
          projectTypes: [
            "Villa & Residensial",
            "Hospitality & Resort",
            "Komersial & Publik",
            "Masterplan / Kawasan Multi-Unit"
          ],
          fileStatus: "Kesiapan File Saat Ini",
          fileStatuses: [
            "Model 3D Siap (.skp / .rvt / .fbx)",
            "Gambar Kerja 2D CAD / PDF Siap",
            "Baru Sketsa Konsep & Moodboard"
          ],
          deliverables: "Kebutuhan Output Visual",
          deliverableOptions: [
            "Foto Render Eksterior & Interior 4K",
            "Paket Lengkap (15-20 Foto + Video Walkthrough 4K)",
            "Khusus Video Animasi Walkthrough 3D",
            "Masterplan / Udara / Panorama 360",
            "Kerja Sama Retainer Overflow Bulanan"
          ],
          area: "Perkiraan Luas Bangunan / Skala",
          areas: [
            "Di bawah 100 m2",
            "100 sampai 200 m2",
            "200 sampai 400 m2",
            "Di atas 400 m2 / Kawasan Multi-Unit",
            "Berdasarkan Daftar View Khusus"
          ],
          timeline: "Target Waktu Presentasi / Peluncuran",
          timelines: [
            "Mendesak (Dalam 14 Hari)",
            "2 sampai 4 Minggu",
            "1 sampai 2 Bulan",
            "Fleksibel / Tahap Perencanaan"
          ],
          notes: "Lokasi Proyek, Link Google Drive, atau Catatan Khusus",
          notesPlaceholder: "Contoh: Villa 3KT di Bingin, file SketchUp sudah siap di Drive, untuk persetujuan material owner awal bulan depan..."
        },
        previewLabel: "Pratinjau pesan brief",
        submitWa: "Kirim Brief ke WhatsApp",
        submitEmail: "Kirim Brief lewat Email",
        copyBtn: "Salin Brief",
        copiedToast: "Teks brief berhasil disalin.",
        addressLabel: "Studio Bali",
        addressValue: "Jl. Sekar Jepun V No.23, Kesiman Kertalangu, Denpasar Timur, Bali 80237, Indonesia",
        hoursValue: "Senin s/d Sabtu, 09.00 s/d 18.00 WITA",
        waTemplateIntro: "Halo tim BLACK RNDR, kami ingin mengecek lingkup kerja dan ketersediaan jadwal untuk proyek berikut:"
      },
      footer: {
        tagline: "Make your design look real. Partner visualisasi 3D eksternal untuk kontraktor, arsitek, dan developer properti.",
        channelsLabel: "Kanal Studio",
        mapsLink: "Buka Lokasi di Google Maps ↗",
        showreelLink: "Showreel",
        backTop: "Kembali ke atas ↑",
        rights: "2026 BLACK RNDR Studio. Seluruh karya portofolio ditampilkan atas izin resmi."
      }
    }
  };

  /* 4. Application State */
  const state = {
    lang: localStorage.getItem("br_lang") === "id" ? "id" : "en",
    theme: localStorage.getItem("br_theme") === "light" ? "light" : "dark",
    activeFilter: "all",
    compareMode: "wireframe",
    compareSplit: 50,
    openFaqIndex: 0,
    activeProject: null,
    activeImageIndex: 0,
    lastFocusedElement: null,
    brief: {
      roleIdx: 0,
      typeIdx: 0,
      fileIdx: 0,
      delivIndices: [0],
      areaIdx: 1,
      timelineIdx: 1
    }
  };

  function getByPath(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
  }

  /* 5. Theme, Navbar Scroll State, Reveal Observer & Live Bali Clock */
  function applyTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem("br_theme", state.theme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", state.theme === "light" ? "#F5F2EB" : "#0C0C0F");
    }

    const themeLabel = document.getElementById("theme-label");
    if (themeLabel) {
      themeLabel.textContent = state.theme === "dark" ? "LIGHT" : "DARK";
    }
  }

  function updateNavbarScroll() {
    const nav = document.getElementById("site-navbar");
    if (!nav) return;
    nav.classList.toggle("is-scrolled", window.scrollY > 40);
  }

  function initRevealObserver() {
    const targets = document.querySelectorAll(".br-reveal");
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px -24px 0px" }
    );

    targets.forEach((el) => io.observe(el));
  }

  function updateBaliClock() {
    const el = document.getElementById("bali-live-time");
    if (!el) return;
    try {
      const formatted = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Makassar",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).format(new Date());
      el.textContent = `${formatted} WITA · Denpasar, Bali`;
    } catch (_err) {
      el.textContent = "WITA (GMT+8) · Denpasar, Bali";
    }
  }

  /* 6. Works Gallery Renderer (Asymmetric Monograph Grid) */
  function updateFilterCounts() {
    const counts = {
      all: PROJECTS.length,
      villa: PROJECTS.filter((p) => p.category === "villa").length,
      hospitality: PROJECTS.filter((p) => p.category === "hospitality").length,
      masterplan: PROJECTS.filter((p) => p.category === "masterplan").length
    };
    Object.keys(counts).forEach((key) => {
      const el = document.querySelector(`[data-filter-count="${key}"]`);
      if (el) el.textContent = String(counts[key]);
    });
  }

  function renderWorksGrid() {
    const grid = document.getElementById("works-grid");
    if (!grid) return;
    const dict = COPY[state.lang].work;
    const list = state.activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === state.activeFilter);

    grid.classList.toggle("is-all", state.activeFilter === "all");
    grid.classList.toggle("is-single", list.length === 1);
    grid.innerHTML = "";

    list.forEach((project, idx) => {
      const card = document.createElement("article");
      card.className = "br-project-card";
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.setAttribute("aria-label", `${dict.viewCase}: ${project.title}`);

      const openHandler = () => openCaseModal(project.id);
      card.addEventListener("click", openHandler);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHandler();
        }
      });

      const thumb = document.createElement("div");
      thumb.className = "br-project-thumb";
      const img = document.createElement("img");
      img.src = project.images[0];
      img.alt = `${project.title} - ${project.location}`;
      img.decoding = "async";
      if (idx < 2) img.loading = "eager";
      img.width = 1600;
      img.height = 1000;
      thumb.appendChild(img);

      const body = document.createElement("div");
      body.className = "br-project-body";

      const head = document.createElement("div");
      head.className = "br-project-head";

      const title = document.createElement("h3");
      title.className = "br-project-title";
      const numSpan = document.createElement("span");
      numSpan.className = "br-project-index";
      numSpan.textContent = String(idx + 1).padStart(2, "0");
      title.append(numSpan, document.createTextNode(project.title));

      const arrow = document.createElement("span");
      arrow.className = "br-project-arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "↗";
      head.append(title, arrow);

      const subline = document.createElement("div");
      subline.className = "br-project-subline";

      const desc = document.createElement("p");
      desc.className = "br-project-desc";
      desc.textContent = project.deliverables[state.lang];

      const meta = document.createElement("span");
      meta.className = "br-project-meta";
      const plateWord = project.images.length === 1 ? dict.plateSingle : dict.platePlural;
      meta.textContent = project.videoUrl
        ? `${project.location} · ${project.year} · ${project.images.length} ${plateWord} · ${dict.videoTag}`
        : `${project.location} · ${project.year} · ${project.images.length} ${plateWord}`;

      subline.append(desc, meta);
      body.append(head, subline);
      card.append(thumb, body);
      grid.appendChild(card);
    });
  }

  /* 7. Before / After Slider Controller */
  function setCompareSplit(val) {
    const clamped = Math.max(0, Math.min(100, Number(val) || 0));
    state.compareSplit = clamped;
    const stage = document.getElementById("compare-stage");
    const range = document.getElementById("compare-range");
    const readout = document.getElementById("compare-readout");
    if (stage) stage.style.setProperty("--split", `${clamped}%`);
    if (range && Number(range.value) !== clamped) range.value = String(clamped);
    if (readout) readout.textContent = `${Math.round(clamped)}%`;
  }

  function applyCompareStudy() {
    const study = COMPARE_STUDIES[state.compareMode] || COMPARE_STUDIES.wireframe;
    const copy = study[state.lang];

    const imgBefore = document.getElementById("compare-img-before");
    const imgAfter = document.getElementById("compare-img-after");
    const badgeBefore = document.getElementById("compare-badge-before");
    const badgeAfter = document.getElementById("compare-badge-after");
    const caption = document.getElementById("compare-caption");
    const btnWire = document.getElementById("mode-wireframe-btn");
    const btnLight = document.getElementById("mode-lighting-btn");

    if (imgBefore && imgBefore.getAttribute("src") !== study.beforeSrc) {
      imgBefore.src = study.beforeSrc;
    }
    if (imgAfter && imgAfter.getAttribute("src") !== study.afterSrc) {
      imgAfter.src = study.afterSrc;
    }
    if (badgeBefore) badgeBefore.textContent = copy.beforeBadge;
    if (badgeAfter) badgeAfter.textContent = copy.afterBadge;
    if (caption) caption.textContent = copy.caption;

    if (btnWire) {
      btnWire.textContent = COMPARE_STUDIES.wireframe[state.lang].btn;
      btnWire.setAttribute("aria-pressed", String(state.compareMode === "wireframe"));
    }
    if (btnLight) {
      btnLight.textContent = COMPARE_STUDIES.lighting[state.lang].btn;
      btnLight.setAttribute("aria-pressed", String(state.compareMode === "lighting"));
    }
  }

  /* 8. Dynamic Editorial Sections Renderer */
  function renderStructuredSections() {
    const t = COPY[state.lang];

    t.hero.kpis.forEach((kpi, idx) => {
      const valEl = document.querySelector(`[data-kpi-val="${idx}"]`);
      const lblEl = document.querySelector(`[data-kpi-label="${idx}"]`);
      if (valEl) valEl.textContent = kpi.value;
      if (lblEl) lblEl.textContent = kpi.label;
    });

    Object.entries(t.work.filters).forEach(([key, label]) => {
      const el = document.querySelector(`[data-filter-label="${key}"]`);
      if (el) el.textContent = label;
    });

    /* Accuracy Callouts */
    const calloutsWrap = document.getElementById("accuracy-callouts");
    if (calloutsWrap) {
      calloutsWrap.innerHTML = "";
      t.accuracy.callouts.forEach((item) => {
        const el = document.createElement("div");
        el.className = "br-callout-item";
        const code = document.createElement("div");
        code.className = "br-callout-code";
        code.textContent = item.code;
        const title = document.createElement("h3");
        title.className = "br-callout-title";
        title.textContent = item.title;
        const body = document.createElement("p");
        body.className = "br-callout-body";
        body.textContent = item.body;
        el.append(code, title, body);
        calloutsWrap.appendChild(el);
      });
    }

    /* 2x2 Partner Matrix */
    const pillarsList = document.getElementById("pillars-grid");
    if (pillarsList) {
      pillarsList.innerHTML = "";
      t.pillars.items.forEach((item) => {
        const row = document.createElement("article");
        row.className = "br-pillar-row";

        const top = document.createElement("div");
        top.className = "br-pillar-top";
        const index = document.createElement("span");
        index.className = "br-pillar-index";
        index.textContent = item.index;
        const aud = document.createElement("span");
        aud.className = "br-pillar-audience";
        aud.textContent = item.audience;
        top.append(index, aud);

        const title = document.createElement("h3");
        title.className = "br-pillar-title";
        title.textContent = item.title;

        const body = document.createElement("p");
        body.className = "br-pillar-copy";
        body.textContent = item.body;

        const proof = document.createElement("div");
        proof.className = "br-pillar-proof";
        proof.textContent = item.proof;

        row.append(top, title, body, proof);
        pillarsList.appendChild(row);
      });
    }

    /* Services & SLA */
    const servicesList = document.getElementById("services-grid");
    if (servicesList) {
      servicesList.innerHTML = "";
      t.services.cards.forEach((item) => {
        const row = document.createElement("article");
        row.className = "br-service-row";

        const idx = document.createElement("div");
        idx.className = "br-service-index";
        idx.textContent = item.index;

        const head = document.createElement("div");
        const title = document.createElement("h3");
        title.className = "br-service-title";
        title.textContent = item.title;
        const sla = document.createElement("div");
        sla.className = "br-service-sla";
        sla.textContent = item.sla;
        head.append(title, sla);

        const ul = document.createElement("ul");
        ul.className = "br-service-specs";
        item.specs.forEach((line) => {
          const li = document.createElement("li");
          li.textContent = line;
          ul.appendChild(li);
        });

        const actionWrap = document.createElement("div");
        actionWrap.className = "br-service-action";
        const selectBtn = document.createElement("button");
        selectBtn.type = "button";
        selectBtn.className = "br-btn br-btn-secondary br-btn-sm";
        selectBtn.textContent = `${t.services.selectScope} →`;
        selectBtn.addEventListener("click", () => {
          state.brief.delivIndices = [item.delivIndex];
          renderBriefControls();
          updateBriefPreview();
          document.getElementById("brief")?.scrollIntoView({ behavior: "smooth" });
        });
        actionWrap.appendChild(selectBtn);

        row.append(idx, head, ul, actionWrap);
        servicesList.appendChild(row);
      });
    }

    const guardrailEl = document.getElementById("services-guardrail");
    if (guardrailEl) guardrailEl.textContent = t.services.guardrail;

    /* 4-Step Pipeline & QC Strip */
    const pipelineGrid = document.getElementById("pipeline-grid");
    if (pipelineGrid) {
      pipelineGrid.innerHTML = "";
      t.process.steps.forEach((step) => {
        const item = document.createElement("article");
        item.className = "br-step-item";

        const num = document.createElement("div");
        num.className = "br-step-num";
        num.textContent = step.num;

        const title = document.createElement("h3");
        title.className = "br-step-title";
        title.textContent = step.title;

        const desc = document.createElement("p");
        desc.className = "br-step-desc";
        desc.textContent = step.body;

        const gate = document.createElement("div");
        gate.className = "br-step-gate";
        gate.textContent = step.gate;

        item.append(num, title, desc, gate);
        pipelineGrid.appendChild(item);
      });
    }

    const qcPoints = document.getElementById("qc-points");
    if (qcPoints) {
      qcPoints.innerHTML = "";
      t.process.qcItems.forEach((qc) => {
        const item = document.createElement("div");
        item.className = "br-qc-point";
        const tag = document.createElement("span");
        tag.className = "br-qc-tag";
        tag.textContent = qc.tag;
        const txt = document.createElement("span");
        txt.textContent = qc.title;
        item.append(tag, txt);
        qcPoints.appendChild(item);
      });
    }

    /* FAQ Accordion */
    const faqList = document.getElementById("faq-list");
    if (faqList) {
      faqList.innerHTML = "";
      t.faq.items.forEach((item, idx) => {
        const isOpen = state.openFaqIndex === idx;
        const wrap = document.createElement("div");
        wrap.className = `br-faq-item${isOpen ? " is-open" : ""}`;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "br-faq-trigger";
        btn.setAttribute("aria-expanded", String(isOpen));
        const panelId = `faq-panel-${idx}`;
        btn.setAttribute("aria-controls", panelId);

        const qSpan = document.createElement("span");
        qSpan.textContent = item.q;
        const icon = document.createElement("span");
        icon.className = "br-faq-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = isOpen ? "-" : "+";
        btn.append(qSpan, icon);

        const panel = document.createElement("div");
        panel.id = panelId;
        panel.className = "br-faq-panel";
        if (!isOpen) panel.hidden = true;
        panel.textContent = item.a;

        btn.addEventListener("click", () => {
          state.openFaqIndex = state.openFaqIndex === idx ? -1 : idx;
          renderStructuredSections();
        });

        wrap.append(btn, panel);
        faqList.appendChild(wrap);
      });
    }
  }

  /* 9. Interactive Project Brief Configurator */
  function populateSelect(selectEl, options, selectedIdx) {
    if (!selectEl) return;
    selectEl.innerHTML = "";
    options.forEach((label, idx) => {
      const opt = document.createElement("option");
      opt.value = String(idx);
      opt.textContent = label;
      if (idx === selectedIdx) opt.selected = true;
      selectEl.appendChild(opt);
    });
  }

  function renderBriefControls() {
    const f = COPY[state.lang].brief.fields;

    const nameInput = document.getElementById("brief-name");
    if (nameInput) nameInput.placeholder = f.namePlaceholder;

    const notesInput = document.getElementById("brief-notes");
    if (notesInput) notesInput.placeholder = f.notesPlaceholder;

    const copyBtnLbl = document.getElementById("brief-copy-label");
    if (copyBtnLbl) copyBtnLbl.textContent = COPY[state.lang].brief.copyBtn;

    populateSelect(document.getElementById("brief-role"), f.roles, state.brief.roleIdx);
    populateSelect(document.getElementById("brief-area"), f.areas, state.brief.areaIdx);
    populateSelect(document.getElementById("brief-timeline"), f.timelines, state.brief.timelineIdx);

    const typeWrap = document.getElementById("brief-type-chips");
    if (typeWrap) {
      typeWrap.innerHTML = "";
      f.projectTypes.forEach((label, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "br-chip-btn";
        btn.setAttribute("aria-pressed", String(state.brief.typeIdx === idx));
        btn.textContent = label;
        btn.addEventListener("click", () => {
          state.brief.typeIdx = idx;
          renderBriefControls();
          updateBriefPreview();
        });
        typeWrap.appendChild(btn);
      });
    }

    const fileWrap = document.getElementById("brief-file-chips");
    if (fileWrap) {
      fileWrap.innerHTML = "";
      f.fileStatuses.forEach((label, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "br-chip-btn";
        btn.setAttribute("aria-pressed", String(state.brief.fileIdx === idx));
        btn.textContent = label;
        btn.addEventListener("click", () => {
          state.brief.fileIdx = idx;
          renderBriefControls();
          updateBriefPreview();
        });
        fileWrap.appendChild(btn);
      });
    }

    const delivWrap = document.getElementById("brief-deliv-chips");
    if (delivWrap) {
      delivWrap.innerHTML = "";
      f.deliverableOptions.forEach((label, idx) => {
        const active = state.brief.delivIndices.includes(idx);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "br-chip-btn";
        btn.setAttribute("aria-pressed", String(active));
        btn.textContent = label;
        btn.addEventListener("click", () => {
          if (state.brief.delivIndices.includes(idx)) {
            if (state.brief.delivIndices.length > 1) {
              state.brief.delivIndices = state.brief.delivIndices.filter((i) => i !== idx);
            }
          } else {
            state.brief.delivIndices = [...state.brief.delivIndices, idx].sort((a, b) => a - b);
          }
          renderBriefControls();
          updateBriefPreview();
        });
        delivWrap.appendChild(btn);
      });
    }
  }

  function getEstimatedSlaText() {
    const b = COPY[state.lang].brief;
    const indices = state.brief.delivIndices;
    // Priority: Masterplan (3) > Full Package (1) > Animation (2) > Retainer (4) > Stills (0)
    const priority = [3, 1, 2, 4, 0];
    const picked = priority.find((p) => indices.includes(p)) ?? 0;
    const windowText = b.slaHints[picked] || b.slaHints[0];
    return `${b.slaPrefix}: ${windowText} · ${b.slaSuffix}`;
  }

  function buildBriefMessage() {
    const b = COPY[state.lang].brief;
    const f = b.fields;
    const isId = state.lang === "id";

    const nameVal = (document.getElementById("brief-name")?.value || "").trim()
      || (isId ? "(Belum diisi)" : "(To be confirmed)");
    const notesVal = (document.getElementById("brief-notes")?.value || "").trim()
      || (isId ? "Mohon info jadwal cek file kerja." : "Please advise schedule availability after file check.");

    const roleText = f.roles[state.brief.roleIdx] || f.roles[0];
    const typeText = f.projectTypes[state.brief.typeIdx] || f.projectTypes[0];
    const fileText = f.fileStatuses[state.brief.fileIdx] || f.fileStatuses[0];
    const delivText = state.brief.delivIndices.map((i) => f.deliverableOptions[i]).filter(Boolean).join(", ");
    const areaText = f.areas[state.brief.areaIdx] || f.areas[0];
    const timeText = f.timelines[state.brief.timelineIdx] || f.timelines[0];

    const lines = isId
      ? [
          b.waTemplateIntro,
          "",
          `- Nama / Studio: ${nameVal}`,
          `- Peran: ${roleText}`,
          `- Tipologi Proyek: ${typeText}`,
          `- Kesiapan File: ${fileText}`,
          `- Kebutuhan Output: ${delivText}`,
          `- Perkiraan Skala: ${areaText}`,
          `- Target Waktu: ${timeText}`,
          `- Catatan / Link File: ${notesVal}`
        ]
      : [
          b.waTemplateIntro,
          "",
          `- Name / Studio: ${nameVal}`,
          `- Role: ${roleText}`,
          `- Project Typology: ${typeText}`,
          `- File Readiness: ${fileText}`,
          `- Deliverables: ${delivText}`,
          `- Building Scale: ${areaText}`,
          `- Target Timeline: ${timeText}`,
          `- Notes / File Link: ${notesVal}`
        ];

    return {
      body: lines.join("\n"),
      subject: isId
        ? `Brief Proyek 3D BLACK RNDR - ${typeText} (${nameVal})`
        : `BLACK RNDR 3D Project Brief - ${typeText} (${nameVal})`
    };
  }

  function updateBriefPreview() {
    const { body, subject } = buildBriefMessage();
    const previewEl = document.getElementById("brief-preview");
    const slaHintEl = document.getElementById("brief-sla-hint");
    const waBtn = document.getElementById("brief-wa-btn");
    const mailBtn = document.getElementById("brief-email-btn");

    if (previewEl) previewEl.textContent = body;
    if (slaHintEl) slaHintEl.textContent = getEstimatedSlaText();
    if (waBtn) {
      waBtn.href = `https://api.whatsapp.com/send/?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(body)}`;
    }
    if (mailBtn) {
      mailBtn.href = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  }

  /* 10. Lightbox Case Study Modal & Showreel Modal */
  function renderCaseModalGallery() {
    const p = state.activeProject;
    if (!p) return;

    const mainImg = document.getElementById("case-main-img");
    const thumbs = document.getElementById("case-thumbs");
    if (mainImg) {
      mainImg.src = p.images[state.activeImageIndex] || p.images[0];
      mainImg.alt = `${p.title} (${state.activeImageIndex + 1}/${p.images.length})`;
    }

    if (thumbs) {
      thumbs.innerHTML = "";
      p.images.forEach((src, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `br-case-thumb-btn${idx === state.activeImageIndex ? " is-active" : ""}`;
        btn.setAttribute("aria-label", `View render ${idx + 1}`);
        const im = document.createElement("img");
        im.src = src;
        im.alt = "";
        btn.appendChild(im);
        btn.addEventListener("click", () => {
          state.activeImageIndex = idx;
          renderCaseModalGallery();
        });
        thumbs.appendChild(btn);
      });
    }
  }

  function populateCaseModalText() {
    const p = state.activeProject;
    if (!p) return;
    const dict = COPY[state.lang].work;

    const titleEl = document.getElementById("case-modal-title");
    const locEl = document.getElementById("case-spec-location");
    const yrEl = document.getElementById("case-spec-year");
    const catEl = document.getElementById("case-spec-category");
    const delivEl = document.getElementById("case-spec-deliverables");
    const decEl = document.getElementById("case-decision-body");
    const vidLink = document.getElementById("case-video-link");

    if (titleEl) titleEl.textContent = p.title;
    if (locEl) locEl.textContent = p.location;
    if (yrEl) yrEl.textContent = p.year;
    if (catEl) catEl.textContent = dict.filters[p.category] || p.category;
    if (delivEl) delivEl.textContent = p.deliverables[state.lang];
    if (decEl) decEl.textContent = p.decision[state.lang];

    if (vidLink) {
      if (p.videoUrl) {
        vidLink.href = p.videoUrl;
        vidLink.hidden = false;
      } else {
        vidLink.hidden = true;
      }
    }
  }

  function openCaseModal(projectId) {
    const found = PROJECTS.find((p) => p.id === projectId);
    if (!found) return;
    state.lastFocusedElement = document.activeElement;
    state.activeProject = found;
    state.activeImageIndex = 0;

    populateCaseModalText();
    renderCaseModalGallery();

    const modal = document.getElementById("case-modal");
    if (modal) {
      modal.hidden = false;
      document.body.classList.add("br-modal-open");
      document.getElementById("case-modal-close")?.focus();
    }
  }

  function closeCaseModal() {
    const modal = document.getElementById("case-modal");
    if (modal && !modal.hidden) {
      modal.hidden = true;
      document.body.classList.remove("br-modal-open");
      state.activeProject = null;
      if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
        state.lastFocusedElement.focus();
      }
    }
  }

  function openShowreelModal() {
    state.lastFocusedElement = document.activeElement;
    const modal = document.getElementById("showreel-modal");
    const wrap = document.getElementById("showreel-frame-wrap");
    if (wrap) {
      wrap.innerHTML = "";
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${YOUTUBE_SHOWREEL_ID}?autoplay=1&rel=0`;
      iframe.title = "BLACK RNDR Official Studio Showreel";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      wrap.appendChild(iframe);
    }
    if (modal) {
      modal.hidden = false;
      document.body.classList.add("br-modal-open");
      document.getElementById("showreel-modal-close")?.focus();
    }
  }

  function closeShowreelModal() {
    const modal = document.getElementById("showreel-modal");
    const wrap = document.getElementById("showreel-frame-wrap");
    if (wrap) wrap.innerHTML = "";
    if (modal && !modal.hidden) {
      modal.hidden = true;
      document.body.classList.remove("br-modal-open");
      if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
        state.lastFocusedElement.focus();
      }
    }
  }

  /* 11. Full Bilingual i18n Synchronization */
  function applyLanguage(lang) {
    state.lang = lang === "id" ? "id" : "en";
    localStorage.setItem("br_lang", state.lang);
    document.documentElement.lang = state.lang;

    const dict = COPY[state.lang];
    document.title = dict.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.meta.description);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = getByPath(dict, key);
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    document.querySelectorAll(".br-lang-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === state.lang));
    });

    const compareRange = document.getElementById("compare-range");
    if (compareRange) compareRange.setAttribute("aria-label", dict.accuracy.sliderAria);

    renderStructuredSections();
    renderWorksGrid();
    applyCompareStudy();
    renderBriefControls();
    updateBriefPreview();
    if (state.activeProject) populateCaseModalText();
  }

  /* 12. Event Listeners & Initialization */
  function bindEvents() {
    window.addEventListener("scroll", updateNavbarScroll, { passive: true });

    document.querySelectorAll(".br-lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.getAttribute("data-lang");
        if (nextLang && nextLang !== state.lang) applyLanguage(nextLang);
      });
    });

    document.getElementById("theme-toggle")?.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileDrawer = document.getElementById("mobile-drawer");
    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener("click", () => {
        const isOpen = mobileDrawer.classList.toggle("is-open");
        mobileDrawer.hidden = !isOpen;
        mobileBtn.setAttribute("aria-expanded", String(isOpen));
      });
      mobileDrawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          mobileDrawer.classList.remove("is-open");
          mobileDrawer.hidden = true;
          mobileBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    document.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const f = btn.getAttribute("data-filter") || "all";
        state.activeFilter = f;
        document.querySelectorAll("[data-filter]").forEach((b) => {
          b.classList.toggle("is-active", b.getAttribute("data-filter") === f);
        });
        renderWorksGrid();
      });
    });

    const compareRange = document.getElementById("compare-range");
    const compareStage = document.getElementById("compare-stage");
    if (compareRange) {
      compareRange.addEventListener("input", (e) => {
        setCompareSplit(e.target.value);
      });
    }
    if (compareStage) {
      let dragging = false;
      const updateFromClientX = (clientX) => {
        const rect = compareStage.getBoundingClientRect();
        if (rect.width <= 0) return;
        const pct = ((clientX - rect.left) / rect.width) * 100;
        setCompareSplit(pct);
      };
      compareStage.addEventListener("pointerdown", (e) => {
        if (e.target === compareRange) return;
        dragging = true;
        updateFromClientX(e.clientX);
      });
      window.addEventListener("pointermove", (e) => {
        if (dragging) updateFromClientX(e.clientX);
      });
      window.addEventListener("pointerup", () => {
        dragging = false;
      });
    }

    document.querySelectorAll("[data-compare-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-compare-mode");
        if (mode && COMPARE_STUDIES[mode]) {
          state.compareMode = mode;
          applyCompareStudy();
        }
      });
    });

    ["brief-name", "brief-notes"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", updateBriefPreview);
    });
    document.getElementById("brief-role")?.addEventListener("change", (e) => {
      state.brief.roleIdx = Number(e.target.value) || 0;
      updateBriefPreview();
    });
    document.getElementById("brief-area")?.addEventListener("change", (e) => {
      state.brief.areaIdx = Number(e.target.value) || 0;
      updateBriefPreview();
    });
    document.getElementById("brief-timeline")?.addEventListener("change", (e) => {
      state.brief.timelineIdx = Number(e.target.value) || 0;
      updateBriefPreview();
    });

    document.getElementById("brief-copy-btn")?.addEventListener("click", async () => {
      const { body } = buildBriefMessage();
      const toast = document.getElementById("brief-toast");
      try {
        await navigator.clipboard.writeText(body);
        if (toast) {
          toast.textContent = COPY[state.lang].brief.copiedToast;
          setTimeout(() => {
            toast.textContent = "";
          }, 3000);
        }
      } catch (_err) {
        if (toast) toast.textContent = body.slice(0, 48) + "...";
      }
    });

    document.getElementById("open-showreel-btn")?.addEventListener("click", openShowreelModal);
    document.getElementById("stage-showreel-btn")?.addEventListener("click", openShowreelModal);
    document.getElementById("showreel-modal-close")?.addEventListener("click", closeShowreelModal);
    document.getElementById("showreel-modal")?.addEventListener("click", (e) => {
      if (e.target.id === "showreel-modal") closeShowreelModal();
    });

    document.getElementById("case-modal-close")?.addEventListener("click", closeCaseModal);
    document.getElementById("case-modal")?.addEventListener("click", (e) => {
      if (e.target.id === "case-modal") closeCaseModal();
    });
    document.getElementById("case-prev-btn")?.addEventListener("click", () => {
      if (!state.activeProject) return;
      const len = state.activeProject.images.length;
      state.activeImageIndex = (state.activeImageIndex - 1 + len) % len;
      renderCaseModalGallery();
    });
    document.getElementById("case-next-btn")?.addEventListener("click", () => {
      if (!state.activeProject) return;
      const len = state.activeProject.images.length;
      state.activeImageIndex = (state.activeImageIndex + 1) % len;
      renderCaseModalGallery();
    });
    document.getElementById("case-brief-btn")?.addEventListener("click", () => {
      const proj = state.activeProject;
      if (proj) {
        const catMap = { villa: 0, hospitality: 1, commercial: 2, masterplan: 3 };
        state.brief.typeIdx = catMap[proj.category] ?? 0;
        const notesEl = document.getElementById("brief-notes");
        if (notesEl && !notesEl.value.trim()) {
          notesEl.value = state.lang === "id"
            ? `Referensi gaya visual: ${proj.title} (${proj.year}).`
            : `Reference visual scope: ${proj.title} (${proj.year}).`;
        }
        renderBriefControls();
        updateBriefPreview();
      }
      closeCaseModal();
      document.getElementById("brief")?.scrollIntoView({ behavior: "smooth" });
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeCaseModal();
        closeShowreelModal();
      } else if (state.activeProject && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
        const len = state.activeProject.images.length;
        state.activeImageIndex = e.key === "ArrowRight"
          ? (state.activeImageIndex + 1) % len
          : (state.activeImageIndex - 1 + len) % len;
        renderCaseModalGallery();
      }
    });
  }

  function handleProjectHash() {
    const rawHash = (window.location.hash || "").replace(/^#/, "").trim();
    if (!rawHash) return;
    const match = PROJECTS.find((p) => p.id === rawHash);
    if (match) {
      document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
      openCaseModal(match.id);
    }
  }

  function init() {
    updateFilterCounts();
    updateBaliClock();
    setInterval(updateBaliClock, 60000);
    applyTheme(state.theme);
    applyLanguage(state.lang);
    setCompareSplit(50);
    bindEvents();
    updateNavbarScroll();
    initRevealObserver();
    handleProjectHash();
    window.addEventListener("hashchange", handleProjectHash);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
