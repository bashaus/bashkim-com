import { MediaProvider } from "media-chrome/react/media-store";
import { ReactNode, useCallback, useState } from "react";

import VideoDialog from "../VideoDialog/load";

export type VideoPlayerLinkProps = Readonly<{
  /**
   * Render function receiving the click handler to open the video dialog
   */
  children: (props: { onClick: () => void }) => ReactNode;

  /**
   * The URL of the video to display in a dialog
   */
  videoUrl: string;
}>;

export default function VideoPlayerLink({
  children,
  videoUrl,
}: VideoPlayerLinkProps) {
  const [open, setOpen] = useState<boolean>(false);

  const handleDialogOpen = useCallback(() => {
    setOpen(true);
  }, []);

  const handleDialogClose = useCallback(() => {
    setOpen(false);
  }, []);

  return (
    <>
      {children({ onClick: handleDialogOpen })}
      <MediaProvider>
        <VideoDialog open={open} onClose={handleDialogClose} url={videoUrl} />
      </MediaProvider>
    </>
  );
}
