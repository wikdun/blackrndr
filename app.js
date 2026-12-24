/* ==========================================================================
   BLACK RNDR PORTFOLIO WEBSITE - APPLICATION CONTROLLER (ZERO DEPENDENCIES)
   ========================================================================== */

(() => {
  "use strict";

  document.documentElement.classList.add("br-has-js");

  const WHATSAPP_PHONE = "6283174998565";
  const STUDIO_EMAIL = "blackcompany3d@gmail.com";
  const YOUTUBE_SHOWREEL_ID = "kzJMCAqHCa0";

  /* 1. Curated Whitelisted Non-NDA Real Commissions (8 Public Projects) */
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
        en: "Timber gable villa exterior & interior package",
        id: "Paket eksterior & interior villa atap pelana kayu"
      },
      decision: {
        en: "Matched double-height window frames, overhanging planter eaves, and warm timber ceilings across 15 camera views.",
        id: "Menjaga proporsi kusen kaca dua lantai, tritisan tanaman gantung, dan plafon kayu hangat di 15 sudut kamera."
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
        en: "Exposed concrete twilight, daylight stills & walkthrough",
        id: "Eksterior beton ekspos senja, siang & video walkthrough"
      },
      decision: {
        en: "Balanced raw concrete walls against warm interior lighting so both twilight and daylight options cleared owner approval.",
        id: "Menyeimbangkan dinding beton ekspos dengan lampu hangat ruang untuk persetujuan suasana senja maupun siang."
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
        en: "Courtyard villa exterior, living room & material study",
        id: "Eksterior villa courtyard, ruang keluarga & studi material"
      },
      decision: {
        en: "Helped architect, contractor, and owner agree on stone plaster, wood tones, and daylight before fit-out began.",
        id: "Membantu arsitek, kontraktor, dan owner menyepakati batu alam, warna kayu, serta cahaya alami sebelum interior dimulai."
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
        en: "Triple-gable villa facade & timber gate study",
        id: "Studi fasad villa tiga pelana & gerbang kayu"
      },
      decision: {
        en: "Tested the triple-gable roofline, tall black-framed glass, and evening gate lighting on a compact Kuta plot.",
        id: "Menguji irama atap tiga pelana, kaca tinggi berbingkai hitam, dan lampu pagar malam di lahan Kuta."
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
        en: "Riverfront exterior, rattan suites & walkthrough video",
        id: "Eksterior tepi sungai, kamar rotan & video walkthrough"
      },
      decision: {
        en: "Kept balcony spacing, rattan joinery, and pool terrace flow consistent for hospitality pre-leasing.",
        id: "Menjaga proporsi balkon, furnitur rotan, dan alur teras kolam renang untuk pemasaran sewa kamar."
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
        en: "4m arch courtyard (day & night), suite stills & video",
        id: "Courtyard lengkung 4m (siang & malam), kamar & video"
      },
      decision: {
        en: "Checked the exact same camera across midday Bali sun and warm night lighting around the 4m curved opening.",
        id: "Menguji kamera yang sama di terik matahari siang Bali dan lampu hangat malam pada bukaan lengkung 4m."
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
        en: "Balinese residence exterior, carved stone gate & street view",
        id: "Eksterior hunian Bali, gerbang batu ukir & tampak jalan"
      },
      decision: {
        en: "Matched angkul-angkul gate proportions, carved paras stone relief, and roof pitch straight from SketchUp files.",
        id: "Menyelaraskan proporsi gerbang angkul-angkul, ukiran batu paras, dan kemiringan atap langsung dari file SketchUp."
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
        en: "Aerial estate masterplan, main gate, Type 68 & 108 units",
        id: "Masterplan udara kawasan, gerbang utama, unit Tipe 68 & 108"
      },
      decision: {
        en: "Mapped estate roads, green areas, arrival gate, and house facades into one sales set for the developer.",
        id: "Memetakan jalan kawasan, ruang hijau, gerbang utama, dan tipe fasad rumah dalam satu paket pemasaran developer."
      }
    }
  ];

  /* 2. Before / After Comparison Studies */
  const COMPARE_STUDIES = {
    wireframe: {
      beforeSrc: "./assets/projects/compare-cepaka-wireframe.jpg",
      afterSrc: "./assets/projects/compare-cepaka-final.jpg",
      en: {
        btn: "01 Model vs Final Render",
        beforeBadge: "3D Model",
        afterBadge: "Final Render",
        caption: "Villa Cepaka B, Tabanan · Timber gable facade"
      },
      id: {
        btn: "01 Model vs Render Final",
        beforeBadge: "Model 3D",
        afterBadge: "Render Final",
        caption: "Villa Cepaka B, Tabanan · Fasad atap pelana kayu"
      }
    },
    lighting: {
      beforeSrc: "./assets/projects/rahime-cube-01.jpg",
      afterSrc: "./assets/projects/rahime-cube-02.jpg",
      en: {
        btn: "02 Daylight vs Evening",
        beforeBadge: "Daylight",
        afterBadge: "Evening",
        caption: "Dari: Rahime Cube · Same camera, day to night"
      },
      id: {
        btn: "02 Siang vs Malam",
        beforeBadge: "Siang",
        afterBadge: "Malam",
        caption: "Dari: Rahime Cube · Kamera sama, siang ke malam"
      }
    }
  };

  /* 3. Process Visual Progression Assets (reuses verified local renders) */
  const PROCESS_IMAGES = [
    "./assets/projects/compare-cepaka-wireframe.jpg",
    "./assets/projects/rahime-cube-01.jpg",
    "./assets/projects/rahime-cube-02.jpg",
    "./assets/projects/compare-cepaka-final.jpg"
  ];

  /* 4. Bilingual Copy Dictionary (Plain Client Language, Zero Em-Dash, Zero Buzzwords) */
  const COPY = {
    en: {
      meta: {
        title: "BLACK RNDR | Architectural 3D Visualization Studio in Bali",
        description: "Selected 2025/2026 real architectural stills, 4K walkthrough films, and drawing-accurate 3D renders produced in Bali for contractors, architects, and developers worldwide."
      },
      nav: {
        sublabel: "Bali · 3D Studio",
        work: "Selected Works",
        accuracy: "Plan to Render",
        pillars: "Who We Support",
        services: "Services",
        process: "Process",
        faq: "FAQ",
        contact: "Contact",
        cta: "Start a Brief",
        menu: "Menu"
      },
      hero: {
        overline: "Denpasar, Bali · Real 3D Commissions",
        serifHeadline: "Architectural Clarity, Rendered True",
        subBody: "Built directly from your DWG or SketchUp plans in Bali. Photorealistic 4K stills and walkthrough films checked by a Project Lead before delivery.",
        primaryCta: "Start a Brief",
        secondaryCta: "Watch Showreel",
        assurance: "Free 24h file check · Fixed scope before we start",
        videoPause: "Pause",
        videoPlay: "Play",
        videoPauseAria: "Pause background video",
        videoPlayAria: "Play background video",
        showreelCaption: "Official Studio Showreel (3D Archviz, Walkthroughs & Commercial Motion)",
        kpis: [
          { value: "90+", label: "2025/2026 Archived Projects" },
          { value: "7+ Yrs", label: "Bali 3D Production Studio" },
          { value: "4-Point", label: "Lead Review Per View" },
          { value: "3x", label: "Included Minor Revisions" }
        ]
      },
      work: {
        overline: "01 · Selected Works (2025/2026)",
        titleLead: "Real Client Projects,",
        titleAccent: "Not Concept Renders",
        intro: "Public non-NDA commissions delivered for contractors, design-build firms, architects, and hospitality developers across Bali and Indonesia.",
        filters: {
          all: "All Works",
          villa: "Villa & Residential",
          hospitality: "Hospitality & Resort",
          masterplan: "Masterplan"
        },
        qcBadge: "Lead QC Verified",
        viewCase: "Open project",
        watchVideo: "Watch Walkthrough Video ↗",
        requestSimilar: "Brief a Similar Scope",
        emptyTitle: "No public projects in this category yet.",
        emptyReset: "Show all works",
        imgError: "Image preview unavailable",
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
        overline: "02 · Plan to Render",
        titleLead: "True to Your Plans,",
        titleAccent: "Lit for Tropical Reality",
        intro: "Drag the handle to compare the raw 3D model against finished Bali daylight, pool water, and natural stone and timber.",
        beforeBadge: "3D Model",
        afterBadge: "Final Render",
        sliderAria: "Compare raw 3D model against final architectural render",
        callouts: [
          {
            code: "01 · Exact Geometry",
            title: "Walls, Roofs & Windows Match Plans",
            body: "Overhangs, glazing frames, and stair steps follow your DWG elevations and SketchUp model without guesswork."
          },
          {
            code: "02 · Balanced Tropical Light",
            title: "Natural Bali Sun & Warm Evening Glow",
            body: "Real sun angles paired with warm interior lamps keep rooms bright and inviting without washed-out glass."
          },
          {
            code: "03 · Honest Materials",
            title: "Real Stone, Teak & Tropical Plants",
            body: "Natural limestone, wood grain, clear pool water, and local planting tuned for how materials actually look on site."
          }
        ]
      },
      pillars: {
        overline: "03 · Who We Support",
        statement: "We turn your working drawings into clear decisions before construction starts, so owners sign off faster and site teams build what was agreed.",
        items: [
          {
            index: "01",
            audience: "Contractors & Design-Build",
            title: "Lock Owner Sign-Off Before Site Work",
            body: "Show evening lighting, teak ceilings, and Bali stone in 3D before signing SPK so owners stop changing materials mid-build.",
            proof: "Cuts mid-build material rework"
          },
          {
            index: "02",
            audience: "Architecture & Interior Studios",
            title: "Extra Capacity When Deadlines Overlap",
            body: "When your internal team is full, we plug directly into your SketchUp, Revit, or DWG files and keep camera framing consistent.",
            proof: "Direct SketchUp, Revit & DWG handoff"
          },
          {
            index: "03",
            audience: "Boutique Property Developers",
            title: "Sell Off-Plan Villas Clearly",
            body: "Turn approved drawings into hero stills, aerial views, and 4K walkthroughs that international buyers understand immediately.",
            proof: "16:9 decks and 9:16 reels from one scene"
          },
          {
            index: "04",
            audience: "Overseas & White-Label Partners",
            title: "Confidential White-Label Delivery",
            body: "We work strictly under NDA. You keep full client ownership while we send clean previews, revisions, and unwatermarked 4K files.",
            proof: "Full NDA & unwatermarked files"
          }
        ]
      },
      services: {
        overline: "04 · Services & Timing",
        titleLead: "Clear Production Scopes",
        titleAccent: "With Agreed Delivery Dates",
        intro: "We check your files within 24 hours first so every delivery date and revision round stays realistic from day one.",
        selectScope: "Select in Brief",
        cards: [
          {
            index: "01",
            title: "Exterior & Interior Still Renders",
            sla: "5 to 10 working days",
            specs: ["10 to 20 high-res views (Full HD / 4K)", "Daylight, golden hour & evening moods", "Natural 1.6m human eye-level framing"],
            delivIndex: 0
          },
          {
            index: "02",
            title: "3D Walkthrough & Pre-Sales Video",
            sla: "14 to 20 working days",
            specs: ["30s to 120s smooth 4K camera sequences", "16:9 presentation master + 9:16 vertical cut", "Bundled with 10 to 20 matching still renders"],
            delivIndex: 1
          },
          {
            index: "03",
            title: "Masterplan, Aerial & 360 Tour",
            sla: "14 to 21 working days",
            specs: ["Bird's-eye site context & terrain", "3D floorplans & unit type facades", "Interactive 360 views for buyers"],
            delivIndex: 3
          },
          {
            index: "04",
            title: "Monthly Studio Overflow Partner",
            sla: "Weekly milestone drops",
            specs: ["Dedicated recurring weekly queue", "Matched to your studio color & look", "Strict NDA with no fixed staff cost"],
            delivIndex: 4
          }
        ],
        guardrail: "Included in every scope: up to 3 minor revision rounds, full usage rights upon final payment, NDA confidentiality, and 90-day working-file backup."
      },
      checklist: {
        badge: "Free 2027 Resources",
        title: "Pre-Construction 3D Checklist & Studio SLA",
        desc: "Download our 7-point Bali villa 3D inspection sheet or our 2027 white-label turnaround card before locking your tender visuals.",
        ctaChecklist: "7-Point 3D Checklist (PDF) ↗",
        ctaSla: "2027 Capabilities & SLA (PDF) ↗"
      },
      process: {
        overline: "05 · Process",
        titleLead: "Four Steps, From Plans",
        titleAccent: "To Final 4K Renders",
        intro: "Our Project Lead checks every view against your drawings before it leaves our Denpasar studio.",
        steps: [
          {
            num: "01",
            title: "Send Plans & File Check",
            body: "Share your SketchUp, Revit, or DWG/PDF drawings plus a few material references. We confirm scope and dates within 24 hours.",
            gate: "Free 24h file check"
          },
          {
            num: "02",
            title: "3D Model & Camera Approval",
            body: "We build the scene and share draft eye-level and aerial views so you lock composition before we spend time on lighting.",
            gate: "Camera & layout sign-off"
          },
          {
            num: "03",
            title: "Lighting, Materials & Revisions",
            body: "We add natural Bali sun, evening lamps, wood, stone, and plants, then refine details over up to 3 minor revision rounds.",
            gate: "Up to 3x minor revisions"
          },
          {
            num: "04",
            title: "Lead Check & 4K Delivery",
            body: "After our Project Lead reviews every frame against your drawings, we deliver clean 4K stills and video in Google Drive.",
            gate: "4K files + 90-day backup"
          }
        ],
        qcTitle: "4-Point Review Before Delivery",
        qcSub: "Checked by our Project Lead on every release",
        qcItems: [
          { tag: "01", title: "Lighting & exposure balance" },
          { tag: "02", title: "Accurate stone, wood & Bali plants" },
          { tag: "03", title: "Level verticals & 1.6m eye height" },
          { tag: "04", title: "Exact match to plans & notes" }
        ]
      },
      faq: {
        overline: "06 · Questions",
        titleLead: "Practical Answers for",
        titleAccent: "Project Managers & Principals",
        items: [
          {
            q: "What files do we need to send first?",
            a: "A 3D model (.skp, .rvt, .fbx, or .3ds) or 2D AutoCAD/PDF plans (floor plans, elevations, sections), plus a few material references and the view count you need. If you only have 2D plans, we can model the building in 3D for you."
          },
          {
            q: "Why do you take 5 to 10 days instead of 24 hours?",
            a: "Fast overnight outputs often skip drawing checks and real Bali materiality. We model against your plans, match natural light and finishes carefully, and run a Project Lead review on every image before delivery."
          },
          {
            q: "How do revisions work without missing our deadline?",
            a: "Every scope includes up to 3 rounds of minor revisions for materials, lighting mood, plants, and furniture. Because we lock geometry and camera angles early in Step 02, late surprises stay out of the way."
          },
          {
            q: "Can you work white-label under NDA for our firm?",
            a: "Yes. We sign NDAs, deliver unwatermarked files ready for your client decks, and never publish NDA projects on our website or social channels."
          },
          {
            q: "Who owns the final files and how long are backups kept?",
            a: "Full commercial and presentation rights transfer to you on final payment. We keep a secure backup of working scenes for 90 days in case you need extra angles later."
          },
          {
            q: "Can we book monthly capacity instead of quoting per project?",
            a: "Yes. Our Monthly Studio Overflow arrangement reserves weekly production capacity matched to your studio style, without adding full-time in-house salaries."
          }
        ]
      },
      brief: {
        overline: "07 · Project Brief",
        titleLead: "Send Your Plans or Model",
        titleAccent: "For a 24-Hour Check",
        intro: "Pick your scope below to send a clear brief straight to our Denpasar team on WhatsApp or email.",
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
          namePlaceholder: "Your name / Studio or company",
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
            "Masterplan / Aerial / 360 Tour",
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
          notes: "Project Location, Drive Link, or Notes",
          notesPlaceholder: "Location, Google Drive link to plans, or presentation date..."
        },
        previewLabel: "Preview formatted brief",
        submitWa: "Send Brief via WhatsApp ↗",
        submitEmail: "Send Brief via Email ↗",
        copyBtn: "Copy Brief",
        copiedToast: "Copied: brief text is ready to paste.",
        copyError: "Error: could not copy automatically. Open \"Preview formatted brief\" below to copy manually.",
        addressLabel: "Bali Studio",
        addressValue: "Jl. Sekar Jepun V No.23, Kesiman Kertalangu, Denpasar Timur, Bali 80237, Indonesia",
        hoursValue: "Mon to Sat, 09:00 to 18:00 WITA (GMT+8)",
        waTemplateIntro: "Hello BLACK RNDR team, we would like a 24-hour file and schedule check for this project:"
      },
      footer: {
        tagline: "External 3D visualization studio in Bali for contractors, architects, and property developers.",
        channelsLabel: "Studio Channels",
        mapsLink: "Open Studio in Google Maps ↗",
        showreelLink: "Showreel",
        backTop: "Back to top",
        rights: "2026 BLACK RNDR Studio. All portfolio works shown with permission."
      }
    },

    id: {
      meta: {
        title: "BLACK RNDR | Studio Visualisasi Arsitektur 3D di Bali",
        description: "Galeri karya nyata 2025/2026 berupa foto render 4K, video walkthrough, dan visualisasi 3D sesuai gambar kerja dari studio kami di Bali untuk kontraktor, arsitek, serta developer."
      },
      nav: {
        sublabel: "Bali · Studio 3D",
        work: "Portofolio",
        accuracy: "Gambar ke Render",
        pillars: "Untuk Siapa",
        services: "Layanan",
        process: "Proses",
        faq: "Tanya Jawab",
        contact: "Kontak",
        cta: "Kirim Brief",
        menu: "Menu"
      },
      hero: {
        overline: "Denpasar, Bali · Proyek Klien Nyata",
        serifHeadline: "Visual Arsitektur Presisi & Nyata",
        subBody: "Dibuat langsung dari gambar kerja DWG atau SketchUp Anda di Bali. Render 4K dan video walkthrough dicek Project Lead sebelum dikirim.",
        primaryCta: "Kirim Brief Proyek",
        secondaryCta: "Putar Showreel",
        assurance: "Cek file gratis 24 jam · Jadwal & lingkup jelas di awal",
        videoPause: "Jeda",
        videoPlay: "Putar",
        videoPauseAria: "Jeda video latar",
        videoPlayAria: "Putar video latar",
        showreelCaption: "Showreel Resmi Studio (Visualisasi Arsitektur 3D, Walkthrough & Komersial)",
        kpis: [
          { value: "90+", label: "Proyek Terdata 2025/2026" },
          { value: "7+ Thn", label: "Studio Produksi 3D di Bali" },
          { value: "4-Point", label: "Cek Lead Tiap Gambar" },
          { value: "3x", label: "Revisi Minor Termasuk" }
        ]
      },
      work: {
        overline: "01 · Portofolio Pilihan (2025/2026)",
        titleLead: "Proyek Klien Nyata,",
        titleAccent: "Bukan Render Konsep",
        intro: "Proyek non-NDA yang sudah kami kerjakan bersama kontraktor, studio design-build, arsitek, dan developer di Bali serta Indonesia.",
        filters: {
          all: "Semua Proyek",
          villa: "Villa & Residensial",
          hospitality: "Hospitality & Resort",
          masterplan: "Masterplan"
        },
        qcBadge: "Lulus Cek Lead",
        viewCase: "Buka proyek",
        watchVideo: "Putar Video Walkthrough ↗",
        requestSimilar: "Tanyakan Lingkup Serupa",
        emptyTitle: "Belum ada proyek publik di kategori ini.",
        emptyReset: "Tampilkan semua proyek",
        imgError: "Pratinjau gambar gagal dimuat",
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
        overline: "02 · Gambar ke Render",
        titleLead: "Sesuai Gambar Kerja,",
        titleAccent: "Terkalibrasi Cahaya Tropis",
        intro: "Geser garis pembanding untuk melihat model 3D mentah berubah menjadi cahaya siang Bali, air kolam, batu alam, dan kayu yang nyata.",
        beforeBadge: "Model 3D",
        afterBadge: "Render Final",
        sliderAria: "Bandingkan model 3D awal dengan hasil render arsitektur akhir",
        callouts: [
          {
            code: "01 · Geometri Sesuai",
            title: "Dinding, Atap & Kusen Ikut Gambar",
            body: "Tritisan atap, bingkai kaca, dan anak tangga mengikuti tampak DWG serta model SketchUp Anda tanpa menebak."
          },
          {
            code: "02 · Cahaya Tropis Seimbang",
            title: "Matahari Bali & Lampu Hangat Malam",
            body: "Arah cahaya alami dipadukan lampu ruang hangat sehingga interior jelas tanpa kaca tampak putih pecah."
          },
          {
            code: "03 · Material Jujur",
            title: "Batu, Kayu Jati & Tanaman Lokal",
            body: "Tekstur batu kapur, serat jati, kejernihan kolam, dan vegetasi Bali disesuaikan tampilan aslinya di lapangan."
          }
        ]
      },
      pillars: {
        overline: "03 · Untuk Siapa",
        statement: "Kami mengubah gambar kerja Anda menjadi keputusan yang jelas sebelum pembangunan dimulai, sehingga owner cepat setuju dan tim lapangan membangun sesuai rencana.",
        items: [
          {
            index: "01",
            audience: "Kontraktor & Design-Build",
            title: "Kunci Persetujuan Owner Sebelum SPK",
            body: "Perlihatkan lampu malam, plafon jati, dan batu Bali di 3D sebelum tanda tangan SPK agar material tidak diubah saat tukang bekerja.",
            proof: "Mengurangi bongkar ulang di lapangan"
          },
          {
            index: "02",
            audience: "Studio Arsitektur & Interior",
            title: "Kapasitas Tambahan Saat Deadline Mepet",
            body: "Saat tim internal penuh, kami langsung melanjutkan file SketchUp, Revit, atau DWG Anda dengan framing yang konsisten.",
            proof: "Serah terima rapi SketchUp, Revit & DWG"
          },
          {
            index: "03",
            audience: "Developer Properti & Villa",
            title: "Jual Unit Off-Plan Dengan Jelas",
            body: "Ubah gambar kerja menjadi foto utama, tampilan udara, dan video 4K yang langsung dipahami calon pembeli internasional.",
            proof: "Materi 16:9 & Reels 9:16 dari satu scene"
          },
          {
            index: "04",
            audience: "Mitra White-Label & NDA",
            title: "Pengiriman Rahasia Tanpa Watermark",
            body: "Kami bekerja penuh di bawah NDA. Hubungan klien tetap di tangan Anda, kami kirim preview hingga file 4K bersih.",
            proof: "NDA penuh & file tanpa watermark"
          }
        ]
      },
      services: {
        overline: "04 · Layanan & Jadwal",
        titleLead: "Lingkup Kerja Jelas",
        titleAccent: "Dengan Tanggal Kirim Pasti",
        intro: "Kami periksa file Anda dalam 24 jam terlebih dahulu agar jadwal kirim dan revisi benar-benar realistis sejak hari pertama.",
        selectScope: "Pilih ke Brief",
        cards: [
          {
            index: "01",
            title: "Render Foto Eksterior & Interior",
            sla: "5 sampai 10 hari kerja",
            specs: ["10 s/d 20 sudut resolusi tinggi (Full HD / 4K)", "Suasana siang, sore & malam", "Sudut pandang mata manusia 1.6m"],
            delivIndex: 0
          },
          {
            index: "02",
            title: "Video Walkthrough & Pre-Sales",
            sla: "14 sampai 20 hari kerja",
            specs: ["Animasi halus 30 sampai 120 detik (4K)", "Master 16:9 + potongan vertikal 9:16", "Sudah termasuk 10 s/d 20 foto senada"],
            delivIndex: 1
          },
          {
            index: "03",
            title: "Masterplan, Udara & Tur 360",
            sla: "14 sampai 21 hari kerja",
            specs: ["Tampilan udara kawasan & kontur lahan", "Denah 3D & variasi fasad tipe unit", "Panorama interaktif 360 untuk pembeli"],
            delivIndex: 3
          },
          {
            index: "04",
            title: "Partner Overflow Studio Bulanan",
            sla: "Pengiriman mingguan",
            specs: ["Antrean produksi rutin tiap minggu", "Menyesuaikan gaya warna studio Anda", "NDA ketat tanpa biaya gaji tetap"],
            delivIndex: 4
          }
        ],
        guardrail: "Termasuk di setiap paket: maksimal 3x revisi minor gratis, hak pakai penuh setelah pelunasan, kerahasiaan NDA, dan cadangan file kerja 90 hari."
      },
      checklist: {
        badge: "Dokumen Gratis 2027",
        title: "Checklist 3D Pra-Konstruksi & SLA Studio",
        desc: "Unduh lembar pemeriksaan 7 poin visual villa Bali atau kartu estimasi waktu white-label 2027 sebelum mengunci materi tender Anda.",
        ctaChecklist: "Checklist 3D 7 Poin (PDF) ↗",
        ctaSla: "Kapabilitas & SLA 2027 (PDF) ↗"
      },
      process: {
        overline: "05 · Proses",
        titleLead: "Empat Tahap, Dari Gambar",
        titleAccent: "Ke Render Final 4K",
        intro: "Project Lead kami memeriksa setiap sudut terhadap gambar kerja Anda sebelum dikirim dari studio Denpasar.",
        steps: [
          {
            num: "01",
            title: "Kirim Gambar & Cek File",
            body: "Bagikan file SketchUp, Revit, atau DWG/PDF serta beberapa referensi material. Kami konfirmasi lingkup dan jadwal dalam 24 jam.",
            gate: "Cek file gratis 24 jam"
          },
          {
            num: "02",
            title: "Model 3D & Kunci Kamera",
            body: "Kami susun scene dan kirim draf sudut mata serta udara agar komposisi disepakati sebelum masuk tahap pencahayaan.",
            gate: "Persetujuan sudut & massa"
          },
          {
            num: "03",
            title: "Cahaya, Material & Revisi",
            body: "Kami atur matahari Bali, lampu malam, kayu, batu, dan tanaman, lalu sempurnakan lewat maksimal 3 putaran revisi minor.",
            gate: "Maksimal 3x revisi minor"
          },
          {
            num: "04",
            title: "Cek Lead & Kirim 4K",
            body: "Setelah Project Lead mencocokkan tiap gambar dengan denah Anda, file 4K bersih dan video dikirim lewat Google Drive.",
            gate: "File 4K + cadangan 90 hari"
          }
        ],
        qcTitle: "4 Poin Pemeriksaan Sebelum Kirim",
        qcSub: "Dicek langsung oleh Project Lead di setiap pengiriman",
        qcItems: [
          { tag: "01", title: "Cahaya & eksposur seimbang" },
          { tag: "02", title: "Batu, kayu & tanaman Bali sesuai" },
          { tag: "03", title: "Garis vertikal tegak & tinggi 1.6m" },
          { tag: "04", title: "Sesuai gambar kerja & catatan revisi" }
        ]
      },
      faq: {
        overline: "06 · Tanya Jawab",
        titleLead: "Jawaban Praktis untuk",
        titleAccent: "Kontraktor, PM & Arsitek Prinsipal",
        items: [
          {
            q: "File apa saja yang perlu kami kirim di awal?",
            a: "Model 3D (.skp, .rvt, .fbx, atau .3ds) atau gambar kerja 2D AutoCAD/PDF (denah, tampak, potongan), ditambah referensi material dan perkiraan jumlah sudut. Jika baru ada 2D CAD, tim kami siap membuat model 3D-nya."
          },
          {
            q: "Kenapa pengerjaan butuh 5 sampai 10 hari, bukan 24 jam?",
            a: "Hasil kilat semalam sering melewatkan cek gambar kerja dan keaslian material Bali. Kami menyesuaikan ukuran dengan denah, merapikan cahaya alami, dan memeriksa tiap gambar lewat Project Lead sebelum kirim."
          },
          {
            q: "Bagaimana alur revisi agar jadwal presentasi aman?",
            a: "Setiap paket termasuk maksimal 3 putaran revisi minor untuk material, suasana lampu, tanaman, dan furnitur. Karena bentuk bangunan dan kamera sudah dikunci pada Tahap 02, kejutan di akhir bisa dihindari."
          },
          {
            q: "Apakah bisa kerja white-label dengan perjanjian NDA?",
            a: "Bisa. Kami menandatangani NDA, menyerahkan file bersih tanpa watermark untuk presentasi Anda, dan tidak pernah mengunggah proyek NDA ke publik."
          },
          {
            q: "Siapa pemilik hak pakai dan berapa lama cadangan disimpan?",
            a: "Hak pakai penuh berpindah ke Anda setelah pelunasan. Kami menyimpan cadangan file kerja dengan aman selama 90 hari jika suatu saat butuh sudut tambahan."
          },
          {
            q: "Apakah tersedia kerja sama kapasitas bulanan?",
            a: "Tersedia. Skema Partner Overflow Bulanan menyiapkan alokasi produksi mingguan sesuai standar gaya studio Anda tanpa menambah beban gaji tim tetap."
          }
        ]
      },
      brief: {
        overline: "07 · Brief Proyek",
        titleLead: "Kirim Gambar atau Model",
        titleAccent: "Untuk Cek 24 Jam",
        intro: "Pilih kebutuhan Anda di bawah ini untuk mengirim brief rapi langsung ke tim kami di Denpasar lewat WhatsApp atau email.",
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
          namePlaceholder: "Nama Anda / Nama studio atau perusahaan",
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
            "Masterplan / Udara / Tur 360",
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
          notes: "Lokasi Proyek, Link Google Drive, atau Catatan",
          notesPlaceholder: "Lokasi, link Google Drive gambar kerja, atau tanggal presentasi..."
        },
        previewLabel: "Pratinjau pesan brief",
        submitWa: "Kirim Brief ke WhatsApp ↗",
        submitEmail: "Kirim Brief lewat Email ↗",
        copyBtn: "Salin Brief",
        copiedToast: "Tersalin: teks brief siap ditempel.",
        copyError: "Error: gagal menyalin otomatis. Buka \"Pratinjau pesan brief\" di bawah untuk menyalin manual.",
        addressLabel: "Studio Bali",
        addressValue: "Jl. Sekar Jepun V No.23, Kesiman Kertalangu, Denpasar Timur, Bali 80237, Indonesia",
        hoursValue: "Senin s/d Sabtu, 09.00 s/d 18.00 WITA",
        waTemplateIntro: "Halo tim BLACK RNDR, kami ingin cek file dan jadwal 24 jam untuk proyek berikut:"
      },
      footer: {
        tagline: "Studio visualisasi 3D eksternal di Bali untuk kontraktor, arsitek, dan developer properti.",
        channelsLabel: "Kanal Studio",
        mapsLink: "Buka Lokasi di Google Maps ↗",
        showreelLink: "Showreel",
        backTop: "Kembali ke atas",
        rights: "2026 BLACK RNDR Studio. Seluruh karya portofolio ditampilkan atas izin resmi."
      }
    }
  };

  /* 5. Application State */
  const state = {
    lang: localStorage.getItem("br_lang") === "id" ? "id" : "en",
    theme: localStorage.getItem("br_theme") === "light" ? "light" : "dark",
    activeFilter: "all",
    compareMode: "wireframe",
    compareSplit: 50,
    activeProject: null,
    activeImageIndex: 0,
    heroVideoUserPaused: false,
    heroVideoInView: true,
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

  /* 6. Theme, Scroll Navbar, Reveal Observer & Live Bali Clock */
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

  /* 7. Works Gallery Renderer (Monograph Grid + Empty & Error States + Lazy Priority) */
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

  function attachImgFallback(img, container, fallbackText) {
    img.addEventListener("error", () => {
      container.classList.add("is-broken");
      img.remove();
      const msg = document.createElement("span");
      msg.textContent = fallbackText;
      container.appendChild(msg);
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

    if (!list.length) {
      const empty = document.createElement("div");
      empty.className = "br-empty-state";
      const p = document.createElement("p");
      p.textContent = dict.emptyTitle;
      const reset = document.createElement("button");
      reset.type = "button";
      reset.className = "br-btn br-btn-secondary";
      reset.textContent = dict.emptyReset;
      reset.addEventListener("click", () => {
        state.activeFilter = "all";
        document.querySelectorAll("[data-filter]").forEach((b) => {
          b.classList.toggle("is-active", b.getAttribute("data-filter") === "all");
        });
        renderWorksGrid();
      });
      empty.append(p, reset);
      grid.appendChild(empty);
      return;
    }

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
      // Keep below-the-fold cards lazy so the LCP hero image keeps priority
      if (idx >= 2) img.loading = "lazy";
      img.width = 1600;
      img.height = 1000;
      attachImgFallback(img, thumb, `${dict.imgError}: ${project.title}`);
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
      head.appendChild(title);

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

  /* 8. Before / After Slider Controller */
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

  /* 9. Dynamic Editorial Sections Renderer */
  function renderFaqAccordion(items) {
    const faqList = document.getElementById("faq-list");
    if (!faqList) return;
    faqList.innerHTML = "";
    items.forEach((item, idx) => {
      const details = document.createElement("details");
      details.className = "br-faq-item";
      if (idx === 0) details.open = true;

      const summary = document.createElement("summary");
      summary.className = "br-faq-trigger";
      summary.textContent = item.q;

      const panel = document.createElement("div");
      panel.className = "br-faq-panel";
      panel.textContent = item.a;

      details.append(summary, panel);
      faqList.appendChild(details);
    });
  }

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

    /* Services & Timing (no decorative arrow on internal Select button) */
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
        selectBtn.textContent = t.services.selectScope;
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

    /* Visual 4-Step Process & QC Strip */
    const pipelineGrid = document.getElementById("pipeline-grid");
    if (pipelineGrid) {
      pipelineGrid.innerHTML = "";
      t.process.steps.forEach((step, idx) => {
        const item = document.createElement("article");
        item.className = "br-step-item";

        const thumb = document.createElement("div");
        thumb.className = "br-step-thumb";
        const img = document.createElement("img");
        img.src = PROCESS_IMAGES[idx] || PROCESS_IMAGES[0];
        img.alt = step.title;
        img.loading = "lazy";
        img.width = 640;
        img.height = 400;
        attachImgFallback(img, thumb, `${t.work.imgError}: ${step.title}`);
        thumb.appendChild(img);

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

        item.append(thumb, num, title, desc, gate);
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

    /* Native <details> FAQ Accordion (rendered once per language switch) */
    renderFaqAccordion(t.faq.items);
  }

  /* 10. Interactive Project Brief Configurator */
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

  /* 11. Native <dialog> Lightbox Case Study & Showreel Modals */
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
    const modal = document.getElementById("case-modal");
    if (!found || !modal) return;
    state.activeProject = found;
    state.activeImageIndex = 0;

    populateCaseModalText();
    renderCaseModalGallery();
    if (!modal.open) modal.showModal();
  }

  function syncHeroVideoToggleUI() {
    const video = document.getElementById("hero-bg-video");
    const btn = document.getElementById("hero-video-toggle");
    const label = document.getElementById("hero-video-toggle-label");
    const pauseIcon = document.getElementById("hero-video-icon-pause");
    const playIcon = document.getElementById("hero-video-icon-play");
    if (!video || !btn || !label) return;

    const copy = COPY[state.lang].hero;
    const isPaused = video.paused;
    label.textContent = isPaused ? copy.videoPlay : copy.videoPause;
    btn.setAttribute("aria-label", isPaused ? copy.videoPlayAria : copy.videoPauseAria);
    if (pauseIcon) pauseIcon.toggleAttribute("hidden", isPaused);
    if (playIcon) playIcon.toggleAttribute("hidden", !isPaused);
  }

  function applyHeroMotionSpeed(video, reduced) {
    if (!video) return;
    video.playbackRate = reduced ? 0.5 : 1;
  }

  function shouldAutoplayHeroVideo() {
    const saveData = Boolean(navigator.connection && navigator.connection.saveData);
    const showreelOpen = Boolean(document.getElementById("showreel-modal")?.open);
    return !state.heroVideoUserPaused && state.heroVideoInView && !document.hidden && !saveData && !showreelOpen;
  }

  function initHeroVideo() {
    const video = document.getElementById("hero-bg-video");
    const btn = document.getElementById("hero-video-toggle");
    const hero = document.getElementById("hero");
    if (!video || !btn) return;

    video.muted = true;
    video.playsInline = true;

    const markReady = () => {
      video.classList.add("is-ready");
      syncHeroVideoToggleUI();
    };

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const saveData = Boolean(navigator.connection && navigator.connection.saveData);
    applyHeroMotionSpeed(video, motionQuery.matches);

    if (video.readyState >= 2) markReady();
    video.addEventListener("loadeddata", markReady);
    video.addEventListener("playing", markReady);
    video.addEventListener("play", syncHeroVideoToggleUI);
    video.addEventListener("pause", syncHeroVideoToggleUI);
    video.addEventListener("canplay", () => {
      if (video.paused && shouldAutoplayHeroVideo()) {
        video.play().catch(() => syncHeroVideoToggleUI());
      }
    });

    const sources = video.querySelectorAll("source");
    const lastSource = sources[sources.length - 1];
    const hideControlOnError = () => {
      btn.hidden = true;
      video.classList.remove("is-ready");
    };
    if (lastSource) {
      lastSource.addEventListener("error", hideControlOnError);
    }
    video.addEventListener("error", () => {
      if (video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
        hideControlOnError();
      }
    });

    if (saveData) {
      video.pause();
      syncHeroVideoToggleUI();
    } else {
      video.play().catch(() => syncHeroVideoToggleUI());
    }

    const onMotionChange = (e) => {
      applyHeroMotionSpeed(video, e.matches);
      if (shouldAutoplayHeroVideo() && video.paused) {
        video.play().catch(() => {});
      }
      syncHeroVideoToggleUI();
    };
    if (motionQuery.addEventListener) {
      motionQuery.addEventListener("change", onMotionChange);
    }

    btn.addEventListener("click", () => {
      if (video.paused) {
        state.heroVideoUserPaused = false;
        if (video.readyState >= 2) video.classList.add("is-ready");
        video.play().catch(() => syncHeroVideoToggleUI());
      } else {
        state.heroVideoUserPaused = true;
        video.pause();
      }
      syncHeroVideoToggleUI();
    });

    if (hero && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            state.heroVideoInView = entry.isIntersecting;
            if (!entry.isIntersecting) {
              if (!video.paused) video.pause();
            } else if (shouldAutoplayHeroVideo()) {
              video.play().catch(() => {});
            }
          });
        },
        { threshold: 0.05 }
      );
      io.observe(hero);
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (!video.paused) video.pause();
      } else if (shouldAutoplayHeroVideo()) {
        video.play().catch(() => {});
      }
    });

    syncHeroVideoToggleUI();
  }

  function openShowreelModal() {
    const modal = document.getElementById("showreel-modal");
    const wrap = document.getElementById("showreel-frame-wrap");
    if (!modal) return;
    const heroVideo = document.getElementById("hero-bg-video");
    if (heroVideo && !heroVideo.paused) heroVideo.pause();
    if (wrap) {
      wrap.innerHTML = "";
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${YOUTUBE_SHOWREEL_ID}?autoplay=1&rel=0`;
      iframe.title = "BLACK RNDR Official Studio Showreel";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      wrap.appendChild(iframe);
    }
    if (!modal.open) modal.showModal();
  }

  /* Safari fallback for <dialog closedby="any"> per modern-web-guidance */
  function installDialogClosedByFallback() {
    if ("closedBy" in HTMLDialogElement.prototype) return;
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = outside(e, dialog);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && outside(e, dialog)) dialog.close();
      });
    }
  }

  /* 12. Full Bilingual i18n Synchronization */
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
    syncHeroVideoToggleUI();
    if (state.activeProject) populateCaseModalText();
  }

  /* 13. Event Listeners & Initialization */
  function bindEvents() {
    window.addEventListener("scroll", updateNavbarScroll, { passive: true });
    installDialogClosedByFallback();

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
          toast.classList.remove("is-error");
          toast.textContent = COPY[state.lang].brief.copiedToast;
          setTimeout(() => {
            if (!toast.classList.contains("is-error")) toast.textContent = "";
          }, 3500);
        }
      } catch (_err) {
        if (toast) {
          toast.classList.add("is-error");
          toast.textContent = COPY[state.lang].brief.copyError;
        }
      }
    });

    const showreelModal = document.getElementById("showreel-modal");
    const caseModal = document.getElementById("case-modal");

    document.getElementById("open-showreel-btn")?.addEventListener("click", openShowreelModal);
    showreelModal?.addEventListener("close", () => {
      const wrap = document.getElementById("showreel-frame-wrap");
      if (wrap) wrap.innerHTML = "";
      const heroVideo = document.getElementById("hero-bg-video");
      if (heroVideo && shouldAutoplayHeroVideo()) {
        heroVideo.play().catch(() => {});
      }
    });

    caseModal?.addEventListener("close", () => {
      state.activeProject = null;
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
      caseModal?.close();
      document.getElementById("brief")?.scrollIntoView({ behavior: "smooth" });
    });

    window.addEventListener("keydown", (e) => {
      if (caseModal?.open && state.activeProject && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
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
    initHeroVideo();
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
