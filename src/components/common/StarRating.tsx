import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, spacing } from '../../utils/theme';

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  size?: number;
  interactive?: boolean;
  onRatingChange?: (rating: number) => void;
}

export const StarRating: React.FC<StarRatingProps> = ({
  rating,
  maxRating = 5,
  size = 20,
  interactive = false,
  onRatingChange,
}) => {
  const handleStarPress = (selectedRating: number) => {
    if (interactive && onRatingChange) {
      onRatingChange(selectedRating);
    }
  };

  const renderStar = (starIndex: number) => {
    const isFilled = starIndex <= rating;

    return (
      <TouchableOpacity
        key={starIndex}
        onPress={() => handleStarPress(starIndex)}
        disabled={!interactive}
        style={styles.star}
      >
        <Text
          style={[
            styles.starText,
            {
              fontSize: size,
              color: isFilled ? colors.warning : colors.gray[300],
            },
          ]}
        >
          ⭐
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {Array.from({ length: maxRating }, (_, index) => renderStar(index + 1))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  star: {
    marginRight: spacing.xs / 2,
  },
  starText: {
    textAlign: 'center',
  },
}); 