import React, { useState } from 'react';
import { Image, View, Text, StyleSheet, ImageSourcePropType } from 'react-native';

interface ImageWithFallbackProps {
  source?: { uri: string };
  style: any;
  fallbackText?: string;
}

const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({ 
  source, 
  style, 
  fallbackText = 'Image' 
}) => {
  const [hasError, setHasError] = useState(false);

  // If no source or empty URI, show fallback immediately
  if (!source || !source.uri || source.uri.trim() === '') {
    return (
      <View style={[style, styles.fallbackContainer]}>
        <Text style={styles.fallbackText}>{fallbackText}</Text>
      </View>
    );
  }

  if (hasError) {
    return (
      <View style={[style, styles.fallbackContainer]}>
        <Text style={styles.fallbackText}>{fallbackText}</Text>
      </View>
    );
  }

  return (
    <Image
      source={source}
      style={style}
      onError={() => setHasError(true)}
    />
  );
};

const styles = StyleSheet.create({
  fallbackContainer: {
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fallbackText: {
    color: '#666',
    fontSize: 12,
    textAlign: 'center',
  },
});

export default ImageWithFallback;
