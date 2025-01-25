import { NavPressable } from "@/components/navigation/navPressable";
import { container, selector, text, text_input } from "@/src/styles";
import { useState } from "react";
import { Modal, Pressable, Text, TextInput, View } from "react-native";
import { Header } from "../header";

interface ModalProps {
  isVisible: boolean;
  onClose: () => void;
}

export const DeviceFilter = ({ isVisible, onClose }: ModalProps) => {
  const [completed, setCompleted] = useState(false);
  const [delayed, setDelayed] = useState(false);

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isVisible}
      onRequestClose={onClose}
    >
      <View className={container.filter}>
        <View className="w-full h-full justify-center p-4 bg-zinc-100 rounded-md gap-y-4">
          <Header title text="Filtro de equipos" />
          <View className={container.input}>
            <TextInput
              className={text_input.basic}
              placeholder="Buscar por modelo"
            />
          </View>
          <View className={container.input}>
            <TextInput
              className={text_input.basic}
              placeholder="Buscar por serie"
            />
          </View>
          <Pressable
            onPress={() => setCompleted(!completed)}
            className={`${selector.disable} ${completed ? selector.enable : ""}`}
          >
            <Text
              className={`${completed ? text.selector_e : text.selector_d}`}
            >
              Completada
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setDelayed(!delayed)}
            className={`${selector.disable} ${delayed ? selector.enable : ""}`}
          >
            <Text className={`${delayed ? text.selector_e : text.selector_d}`}>
              En espera
            </Text>
          </Pressable>
          <NavPressable
            addstyle="mt-8"
            title="Guardar Filtros"
            onPress={onClose}
            disabled={false}
          />
        </View>
      </View>
    </Modal>
  );
};
