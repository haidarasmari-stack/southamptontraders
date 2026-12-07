export type OwnerProjectPhoto = {
  src: string;
  alt: string;
  caption: string;
};

export const ownerProjectPhotos = {
  roofTiles: {
    src: "/images/projects/roof-tiling-in-progress.webp",
    alt: "Red roof tiles being fitted across a residential roof with scaffolding visible below",
    caption: "Roof tiling in progress",
  },
  roofFrame: {
    src: "/images/projects/timber-roof-frame.webp",
    alt: "Timber roof trusses viewed from above during construction",
    caption: "Timber roof structure",
  },
  rafterDetail: {
    src: "/images/projects/rafter-and-insulation-detail.webp",
    alt: "Close view of timber rafters and insulation above a brick wall",
    caption: "Rafter and insulation detail",
  },
  roomInProgress: {
    src: "/images/projects/room-renovation-in-progress.webp",
    alt: "Interior room renovation in progress with work materials on the floor",
    caption: "Room renovation in progress",
  },
  interiorFinish: {
    src: "/images/projects/interior-finishing-work.webp",
    alt: "Unfinished interior with a new window, prepared walls and tools on the floor",
    caption: "Interior finishing work",
  },
} satisfies Record<string, OwnerProjectPhoto>;
