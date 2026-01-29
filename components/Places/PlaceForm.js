import React, { useState } from 'react'
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { Colors } from '../../constants/styles'

import ImagePickerExample from '../ImagePickerExample'
import Input from '../ui/Input'
import LocationPicker from './LocationPicker'

export default function PlaceForm() {
  const [title, setTitle] = useState('')

  function onChangeTitle (val) {
    setTitle(val)
  }

  return (
    <ScrollView style={styles.form}>
      <View style={styles.formContent}>
        <Input onUpdateValue={onChangeTitle}  placeholder='Enter name...' label='Name' value={title} />
        <ImagePickerExample />
        <LocationPicker />
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  form:{
    flex: 1,
    padding: 18,
  },
  formContent: {
    flex: 1,
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 4,
    color: Colors.gray700
  },
  input: {
    marginVertical: 8,
    paddingHorizontal: 6,
    paddingVertical: 10,
    fontSize: 16,
    borderBottomColor: Colors.primary100,
    borderBottomWidth: 2,
    backgroundColor: Colors.primary50
  }
})
