import { useRef, useCallback, useState } from "react";
import { StyleSheet, Button, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import {
  BottomSheetModal,
  BottomSheetView,
  BottomSheetModalProvider,
} from "@gorhom/bottom-sheet";
import WheelPicker, {
  withVirtualized,
} from "@quidone/react-native-wheel-picker";
import CustomBackdrop from "./CustomBackdrop";

const VirtualizedWheelPicker = withVirtualized(WheelPicker);

const data = [...Array(100).keys()].map((index) => ({
  value: index,
  label: index.toString(),
}));

export default function App() {
  const bottomSheetModalRef = useRef(null);
  const [value, setValue] = useState(data[0].value);

  const handlePresentModalPress = useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  return (
    <GestureHandlerRootView>
      <BottomSheetModalProvider>
        <View style={styles.container}>
          <Button
            onPress={handlePresentModalPress}
            title="Present Modal"
            color="black"
          />
        </View>
        <BottomSheetModal
          ref={bottomSheetModalRef}
          enableContentPanningGesture={false}
          backdropComponent={CustomBackdrop}
        >
          <BottomSheetView style={styles.contentContainer}>
            <VirtualizedWheelPicker
              visibleItemCount={9}
              data={data}
              value={value}
              onValueChanged={({ item: { value } }) => setValue(value)}
              enableScrollByTapOnItem={true}
            />
          </BottomSheetView>
        </BottomSheetModal>
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    backgroundColor: "white",
  },
  contentContainer: {
    paddingBottom: 32,
  },
});
