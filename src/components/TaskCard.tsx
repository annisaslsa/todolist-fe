import {
 View,
 Text,
 TouchableOpacity,
 StyleSheet
} from "react-native";

export default function TaskCard({
 task,
 onEdit,
 onDelete,
 onComplete
}:any){

 const getColor=()=>{

  if(task.priority==="High")
   return "#EF4444";

  if(task.priority==="Medium")
   return "#F59E0B";

  return "#22C55E";

 };

 return(

 <View style={styles.card}>

 <View style={styles.row}>

 <Text style={styles.title}>
 {task.title}
 </Text>

 <View
 style={{
 backgroundColor:getColor(),
 paddingHorizontal:10,
 paddingVertical:5,
 borderRadius:20
 }}
 >

 <Text
 style={{
 color:"#fff"
 }}
 >
 {task.priority}
 </Text>

 </View>

 </View>

 <Text style={styles.desc}>
 {task.description}
 </Text>

 <Text>
 Deadline :
 {task.dueDate
 ? new Date(
 task.dueDate
 ).toLocaleDateString()
 : "-"
 }
 </Text>

 <Text>
 Status :
 {
 task.completed
 ? "Selesai"
 : "Belum"
 }
 </Text>

 <View style={styles.action}>

 <TouchableOpacity
 onPress={onComplete}
 >
 <Text
 style={{
 color:"#22C55E"
 }}
 >
 Complete
 </Text>
 </TouchableOpacity>

 <TouchableOpacity
 onPress={onEdit}
 >
 <Text
 style={{
 color:"#2563EB"
 }}
 >
 Edit
 </Text>
 </TouchableOpacity>

 <TouchableOpacity
 onPress={onDelete}
 >
 <Text
 style={{
 color:"#EF4444"
 }}
 >
 Delete
 </Text>
 </TouchableOpacity>

 </View>

 </View>

 );

}

const styles =
StyleSheet.create({

card:{
 backgroundColor:"#fff",
 padding:15,
 borderRadius:20,
 marginBottom:15,
},

row:{
 flexDirection:"row",
 justifyContent:"space-between"
},

title:{
 fontSize:18,
 fontWeight:"bold"
},

desc:{
 marginVertical:10,
 color:"#64748B"
},

action:{
 flexDirection:"row",
 justifyContent:"space-around",
 marginTop:15
}

});