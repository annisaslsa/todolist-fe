import {
 View,
 Text,
 StyleSheet
} from "react-native";

import Colors
from "../constants/color";

export default function StatCard({
 title,
 value
}:any){

 return(

 <View
 style={styles.card}
 >

 <Text
 style={styles.title}
 >
 {title}
 </Text>

 <Text
 style={styles.value}
 >
 {value}
 </Text>

 </View>

 );

}

const styles =
StyleSheet.create({

card:{
 backgroundColor:
 Colors.primary,

 padding:20,

 borderRadius:20,

 marginBottom:15,
},

title:{
 color:"white",
},

value:{
 color:"white",

 fontSize:28,

 fontWeight:"bold",
}

});