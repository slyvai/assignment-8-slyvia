import Link from "next/link";
import {Button} from 'antd'

export default function Home() {
  return (
   <>
   <Button type="primary" style={{fontSize: 20}}><Link href='./profile'>Go To Profile</Link></Button>
   </>
  );
}
