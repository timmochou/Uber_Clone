import { Image, View } from 'react-native';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';

import { icons } from '@/constants';
import { GoogleInputProps } from '@/types/type';

const googlePlacesApiKey = process.env.EXPO_PUBLIC_GOOGLE_API_KEY;

const GoogleTextInput = ({
  icon,
  initialLocation,
  containerStyle,
  textInputBackgroundColor,
  handlePress,
}: GoogleInputProps) => {
  return (
    <View
      className={`flex flex-row items-center justify-center relative z-50 rounded-xl ${containerStyle}`}
    >
      <GooglePlacesAutocomplete
        predefinedPlaces={[]}
        fetchDetails={true}
        placeholder="Search"
        debounce={200}
        enablePoweredByContainer={true}
        minLength={2}
        nearbyPlacesAPI="GooglePlacesSearch"
        // onFail={(error) => console.error('Google Places Error:', error)}
        // onNotFound={() => console.log('No results found')}
        styles={{
          textInputContainer: {
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 20,
            marginHorizontal: 20,
            position: 'relative',
            shadowColor: '#d4d4d4',
          },
          textInput: {
            backgroundColor: textInputBackgroundColor ? textInputBackgroundColor : 'white',
            fontSize: 16,
            fontWeight: '600',
            marginTop: 5,
            width: '100%',
            borderRadius: 200,
          },
          listView: {
            backgroundColor: textInputBackgroundColor ? textInputBackgroundColor : 'white',
            position: 'relative',
            top: 0,
            width: '100%',
            borderRadius: 10,
            shadowColor: '#d4d4d4',
            zIndex: 99,
          },
          poweredContainer: {
            justifyContent: 'flex-end',
            alignItems: 'center',
            borderBottomRightRadius: 5,
            borderBottomLeftRadius: 5,
            borderColor: '#c8c7cc',
            borderTopWidth: 0.5,
          },
        }}
        onPress={(data, details = null) => {
          //console.log('Selected place:', data, details);
          handlePress({
            latitude: details?.geometry.location.lat!,
            longitude: details?.geometry.location.lng!,
            address: data.description,
          });
        }}
        query={{
          key: googlePlacesApiKey,
          language: 'en',
          //types: 'geocode|establishment',
        }}
        renderLeftButton={() => (
          <View className="justify-center items-center w-6 h-6">
            <Image source={icon ? icon : icons.search} className="w-6 h-6" resizeMode="contain" />
          </View>
        )}
        textInputProps={{
          placeholderTextColor: 'gray',
          placeholder: initialLocation ?? 'Where do you want to go?',
          autoFocus: false,
        }}
      />
    </View>
  );
};

export default GoogleTextInput;
