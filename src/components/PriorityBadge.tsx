import {
 Text
}
from "react-native";

export default function PriorityBadge({
 priority
}:any){

 let color =
 "#94A3B8";

 if(
 priority==="High"
 ){

  color="#EF4444";

 }

 if(
 priority==="Medium"
 ){

  color="#2563EB";

 }

 if(
 priority==="Low"
 ){

  color="#22C55E";

 }

 return(

 <Text
 style={{
  color,
  fontWeight:"bold"
 }}
 >
 {priority}
 </Text>

 );

}