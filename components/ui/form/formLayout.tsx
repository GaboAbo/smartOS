import { View, Text, ScrollView } from "react-native";
import { useCallback, useEffect, useState } from "react";

import { FormRow } from "./formRow";
import { NavPressable } from "@/components/navigation/navPressable";
import { SubmitProtocolPressable } from "@/components/navigation/submitProtocolPressable";

import { DeviceInfo, MaintenanceProtocol } from "@/src/api/protocolService";
import { container, text } from "@/src/styles";

type FormLayoutProps = {
  id: string;
  deviceInfo: DeviceInfo;
  formData: MaintenanceProtocol[][];
};

export const FormLayout = ({ id, deviceInfo, formData }: FormLayoutProps) => {
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [currentSectionForm, setCurrentSectionForm] = useState<
    MaintenanceProtocol[]
  >(formData[currentSectionIndex]);

  const updateFormData = useCallback(() => {
    formData[currentSectionIndex] = currentSectionForm;
  }, [currentSectionIndex, currentSectionForm, formData]);

  const handleValueChange = useCallback(
    (objectIndex: number, newValue: string | number | boolean) => {
      setCurrentSectionForm((prevForms) => {
        const updatedForms = [...prevForms];
        updatedForms[objectIndex] = {
          ...updatedForms[objectIndex],
          value: newValue,
        };
        formData[currentSectionIndex] = updatedForms;
        return updatedForms;
      });
    },
    [formData, currentSectionIndex],
  );

  const handleNext = useCallback(() => {
    if (currentSectionIndex < formData.length - 1) {
      setCurrentSectionIndex((prev) => prev + 1);
      updateFormData();
    }
  }, [currentSectionIndex, formData.length, updateFormData]);

  const handlePrevious = useCallback(() => {
    if (currentSectionIndex > 0) {
      setCurrentSectionIndex((prev) => prev - 1);
      updateFormData();
    }
  }, [currentSectionIndex, updateFormData]);

  useEffect(() => {
    setCurrentSectionForm(formData[currentSectionIndex]);
  }, [currentSectionIndex, formData]);

  return (
    <View className={container.protocol}>
      <View className={container.controls}>
        <NavPressable
          title="Anterior"
          onPress={handlePrevious}
          disabled={currentSectionIndex === 0}
          addstyle="w-1/3"
        />
        <Text className={text.information}>
          Seccion {currentSectionIndex + 1} de {formData.length}
        </Text>
        <NavPressable
          title="Siguiente"
          onPress={handleNext}
          disabled={currentSectionIndex === formData.length - 1}
          addstyle="w-1/3"
        />
      </View>
      <View className={container.section}>
        <ScrollView>
          {currentSectionForm.map((field, index) => (
            <FormRow
              key={field.id}
              label={field.name}
              field={field.field}
              value={field.value}
              onValueChange={(newValue) => handleValueChange(index, newValue)}
            />
          ))}
        </ScrollView>
      </View>
      <SubmitProtocolPressable
        style="w-full"
        id={parseInt(id)}
        deviceInfo={deviceInfo}
        form={formData}
      />
    </View>
  );
};
