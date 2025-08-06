import { useBottomSheetModal } from "@gorhom/bottom-sheet";
import Animated, {
  interpolate,
  useAnimatedStyle,
} from "react-native-reanimated";

const CustomBackdrop = ({ animatedIndex, style }) => {
  const { dismiss } = useBottomSheetModal();
  console.log("animatedIndex", animatedIndex.value);
  // animated variables
  const containerAnimatedStyle = useAnimatedStyle(() => ({
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    opacity: interpolate(animatedIndex.value, [-1, 0], [0, 1]),
  }));

  return (
    <Animated.View
      style={[style, containerAnimatedStyle]}
      onTouchEnd={() => {
        dismiss();
      }}
    />
  );
};

export default CustomBackdrop;
