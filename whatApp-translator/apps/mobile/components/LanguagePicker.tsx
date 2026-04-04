import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
} from "react-native";
import { LanguageOption, SUPPORTED_LANGUAGES } from "../types";

interface LanguagePickerProps {
  label: string;
  selected: string;
  onSelect: (code: string) => void;
}

export function LanguagePicker({ label, selected, onSelect }: LanguagePickerProps) {
  const [visible, setVisible] = React.useState(false);

  const selectedOption = SUPPORTED_LANGUAGES.find((l) => l.code === selected);

  return (
    <>
      <TouchableOpacity style={styles.trigger} onPress={() => setVisible(true)}>
        <Text style={styles.triggerLabel}>{label}</Text>
        <Text style={styles.triggerValue}>
          {selectedOption?.label ?? selected}
        </Text>
      </TouchableOpacity>

      <Modal
        visible={visible}
        animationType="slide"
        presentationStyle="formSheet"
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select Language</Text>
            <TouchableOpacity onPress={() => setVisible(false)}>
              <Text style={styles.doneBtn}>Done</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={SUPPORTED_LANGUAGES}
            keyExtractor={(item: LanguageOption) => item.code}
            renderItem={({ item }: { item: LanguageOption }) => (
              <TouchableOpacity
                style={styles.option}
                onPress={() => {
                  onSelect(item.code);
                  setVisible(false);
                }}
              >
                <Text style={styles.optionText}>{item.label}</Text>
                {item.code === selected && (
                  <Text style={styles.checkmark}>✓</Text>
                )}
              </TouchableOpacity>
            )}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  trigger: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: "#F2F2F7",
    borderRadius: 12,
    marginVertical: 6,
  },
  triggerLabel: {
    fontSize: 15,
    color: "#1C1C1E",
  },
  triggerValue: {
    fontSize: 15,
    color: "#0A7CFF",
    fontWeight: "500",
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E5E5EA",
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: "#1C1C1E",
  },
  doneBtn: {
    fontSize: 16,
    color: "#0A7CFF",
    fontWeight: "500",
  },
  option: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  optionText: {
    fontSize: 16,
    color: "#1C1C1E",
  },
  checkmark: {
    fontSize: 16,
    color: "#0A7CFF",
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#E5E5EA",
    marginLeft: 16,
  },
});
