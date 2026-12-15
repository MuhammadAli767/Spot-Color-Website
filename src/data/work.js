export const projects = [
  { slug: 'exhibition-display', title: 'Exhibition venue graphics', category: 'Exhibitions & events' },
  { slug: 'vehicle-wrap', title: 'Branded vehicle wrap', category: 'Vehicle graphics' },
  { slug: 'storefront-signage', title: 'Storefront signage', category: 'Signage' },
  { slug: 'retail-campaign', title: 'Retail campaign graphics', category: 'Print & displays' },
  {
    slug: 'brand-stationery',
    title: 'Knowledge Fund packaging',
    category: 'Branding & design',
    photos: [
      '/media/project-brand-stationery.webp',
      '/media/portfolio/knowledge-fund-box-cover.webp',
      '/media/portfolio/knowledge-fund-open-box.webp',
      '/media/portfolio/knowledge-fund-packaging-detail.webp',
      '/media/portfolio/knowledge-fund-closed-box.webp',
    ],
  },
  { slug: 'event-stage', title: 'Exhibition hall graphics', category: 'Exhibitions & events' },
  { slug: 'vehicle-branding', title: 'Vehicle branding', category: 'Vehicle graphics' },
  { slug: 'illuminated-sign', title: 'Illuminated exterior signage', category: 'Signage' },
  { slug: 'window-graphics', title: 'Window graphics', category: 'Print & displays' },
  { slug: 'identity-design', title: 'Visual identity applications', category: 'Branding & design' },
  { slug: 'show-floor', title: 'Event entrance graphics', category: 'Exhibitions & events' },
  { slug: 'outdoor-display', title: 'Large outdoor display', category: 'Print & displays' },
];

export const posts = [
  {
    slug: 'large-format-print-brief', title: 'How to brief a large-format print project', image: 'digital-printing-feature', category: 'Digital Printing',
    summary: 'The sizes, artwork, materials, and installation details that help your printer quote accurately.',
    sections: [
      ['Start with the location', 'Share a photo of the installation area, the finished dimensions, and whether the print will sit indoors or outdoors. Mention how long it needs to stay up and the distance people will view it from. These details affect material and finishing choices.'],
      ['Send the artwork and usage details', 'Include the brand files and the latest copy. Ask your printer for an artwork template or file requirements before exporting. For a campaign with several sizes, list each placement and quantity so the artwork can be adapted for each one.'],
      ['Leave time for a proof', 'Review the proof for dimensions, text, and placement. Where color or finish is particularly important, request a physical sample. Include the installation date in the brief so production and setup can be scheduled together.'],
    ],
  },
  {
    slug: 'exhibition-stand-brief', title: 'What to include in your exhibition stand brief', image: 'exhibition-stands-feature', category: 'Exhibition Stands',
    summary: 'Turn your floor plan, display needs, and event deadlines into a brief your stand designer can use.',
    sections: [
      ['Share the floor plan and venue rules', 'Provide the stand dimensions, the open sides, and the exhibitor manual as soon as they are available. Mark any known power points and access routes. The designer can use those details to plan the layout and identify production constraints.'],
      ['Explain what visitors will do', 'List any demos, meetings, product displays, or lead capture that will happen on the stand. Think about where staff will greet visitors and what should remain visible when the space is busy.'],
      ['Confirm the production schedule', 'Collect the submission, move-in, and dismantling dates from the organizer. Agree when artwork and the final stand design need approval so the team has time for fabrication, graphics, and setup.'],
    ],
  },
  {
    slug: 'vehicle-branding-checklist', title: 'A checklist for branding your fleet', image: 'blog-vehicle-branding-checklist', category: 'Vehicle Graphics',
    summary: 'Plan what the graphics need to say, how they fit each vehicle, and when the fleet can be wrapped.',
    sections: [
      ['List every vehicle', 'Note the make, model, and year of each vehicle, and take photos of its sides and rear. Differences in windows, panels, and door handles can affect how the same artwork fits across the fleet.'],
      ['Make the message readable', 'Prioritize the company name and the contact detail you want people to see. Review a mockup at a smaller scale to check how those elements read from a distance and across doors or body seams.'],
      ['Coordinate installation', 'Agree which vehicles can be taken out of service and when. Share any existing decals or paint issues with the installer before scheduling, so preparation can be factored into the job.'],
    ],
  },
];
