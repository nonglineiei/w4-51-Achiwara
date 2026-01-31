import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFonts } from "expo-font";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Home() {
    const[text, setText] = useState("")
    const [fruit, setFruit] = useState("")
    const [fontsLoaded] = useFonts("Inter")

    // สั่งให้โหลดค่าตอนเปิดแอป
    useEffect(()=>{
        loadFruit()
    },[])

    // ฟังก์ชันบันทึก
    async function saveFruit(){
        await AsyncStorage.setItem("fruit", text)
        setFruit(text)
        setText("")
    }

    //ฟังก์ชันโหลดค่า
    async function loadFruit(){
        const data = await AsyncStorage.getItem("fruit")
        if (data != null) {
            setFruit(data!.toString())
        }
    }

    // ฟังก์ชันลบค่า
    async function deleteFruit(){
        await AsyncStorage.removeItem("fruit")
        setFruit("")
    }

    return(
        <View style={myStyles.container}>
            {/*แสดงสิ่งที่บันทึก​ */}
            <Text style={{fontSize:19,fontFamily:"Inter",}}>Fruit : {fruit} </Text>

             {/*รับข้อความ */}
            <TextInput style={myStyles.input} value={text} onChangeText={setText}  />

            {/*ปุ่มบันทึก */}
            <TouchableOpacity  onPress={saveFruit} style={myStyles.Save}>
                <Text style={{fontSize: 19, color:"black", fontWeight:"600",}}>บันทึก</Text>
            </TouchableOpacity>

            {/*ปุ่มลบ */}
            <TouchableOpacity onPress={deleteFruit} style={myStyles.Delete}>
                <Text style={{fontSize: 18, color:"black", fontWeight:"600"}}>ลบ</Text>
            </TouchableOpacity>

        </View>
    )
}

const myStyles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:"center",
        alignItems:"center",
        backgroundColor:"#FFFFFF",
    },
    input:{
        borderWidth:3,
        borderRadius:10,
        padding:10,
        marginTop:10,
        marginBottom:10,
        justifyContent:"center",
        alignItems:"center",
        width:"60%",
        borderColor:"skyblue"
    },
    Save:{
        borderWidth:3,
        backgroundColor:"#E8F5E9",
        color:"#66BB6A",
        padding:10,
        marginTop:10,
        marginBottom:10,
        borderRadius:50,
        borderColor:"#66BB6A",
    },
    Delete:{
        borderWidth:3,
        backgroundColor:"#FFEBEE",
        color:"#EF5350",
        padding:10,
        marginTop:10,
        marginBottom:10,
        borderRadius:50,
        borderColor:"#EF5350",
    },
    Fruit:{
        borderWidth:3,
        borderColor:"skyblue",
        fontSize: 18,
        color:"black",
        fontWeight:"600",
        borderRadius:50,
    }
})