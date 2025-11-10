import { useState } from "react";
import {
  Alert,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { z } from "zod";

// 1. Definimos el esquema de validación con Zod
const LoginSchema = z.object({
  email: z.string().email("Por favor, ingresa un correo electrónico válido."),
  password: z
    .string()
    .min(6, "La contraseña debe tener al menos 6 caracteres."),
});

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<any>({});

  // Simulación de inicio de sesión exitoso
  const onLoginSuccess = () => {
    console.log("Inicio de sesión exitoso!");
    Alert.alert("Éxito", `Has iniciado sesión como ${email}`);
    // Aquí normalmente navegarías a la pantalla principal de la app
  };

  const handleLogin = () => {
    try {
      // 2. Validamos los datos con el esquema
      LoginSchema.parse({ email, password });

      // Si la validación es exitosa, limpiamos errores y llamamos a onLoginSuccess
      setErrors({});
      onLoginSuccess();
    } catch (error) {
      // 3. Si la validación falla, capturamos los errores
      if (error instanceof z.ZodError) {
        const formattedErrors: { [key: string]: string } = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            formattedErrors[err.path[0]] = err.message;
          }
        });
        setErrors(formattedErrors);
      }
    }
  };

  return (
    <View className="flex-1 justify-center bg-white p-6">
      <Text className="text-3xl font-bold mb-6">Login</Text>

      <TextInput
        className="border border-gray-300 p-3 rounded-lg mb-4 text-base"
        placeholder="Correo Electrónico"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      {errors.email && <Text className="text-red-500 mb-4">{errors.email}</Text>}

      <TextInput
        className="border border-gray-300 p-3 rounded-lg mb-6 text-base"
        placeholder="Contraseña"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      {errors.password && <Text className="text-red-500 mb-6">{errors.password}</Text>}

      <TouchableOpacity
        className="bg-blue-500 p-4 rounded-lg items-center"
        onPress={handleLogin}
      >
        <Text className="text-white font-bold text-base">Iniciar Sesión</Text>
      </TouchableOpacity>
    </View>
  );
}