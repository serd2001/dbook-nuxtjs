export default function(context){
    context.$axios.onRequest((config)=>{
      config.baseURL="http://localhost:8000/api";
      config.headers.common.Authorization = `Bearer ${context.$cookies.get(
        "token"
      )}`;
    });
    context.$axios.onError((error)=>{
      return false
    })
  }