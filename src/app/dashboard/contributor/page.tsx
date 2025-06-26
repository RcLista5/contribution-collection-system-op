import { CONFIG } from 'src/global-config';
import LayoutContributor from 'src/module/contributor';

// import { BlankView } from 'src/sections/blank/view';

// ----------------------------------------------------------------------

export const metadata = { title: `Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return   <LayoutContributor />;
  // <BlankView title="Page one" >

  // </BlankView>;
}
