import supabase, { supabaseUrl } from "./supabase";

export async function getCabins() {
  let { data, error } = await supabase.from("cabins").select("*");

  if (error) {
    console.error(error);
    throw new Error("Cabins could not be loaded");
  }

  return data;
}

export async function createEditCabin(newCabin, id) {
  // Check if the image data recieved is just image path so it will start with the supabase url or a file (as in edit cabin the user may change the image or keep the old one with the old path)
  const hasImagePath = newCabin.image?.startsWith?.(supabaseUrl);

  //this from supabase website project
  const bucketPath = "storage/v1/object/public/cabin-images";

  const imageName = `${Math.random()}-${newCabin.image.name}`.replaceAll(
    //replace "/" with "" to prevent making a new folders
    "/",
    "",
  );

  const imagePath = hasImagePath
    ? newCabin.image
    : `${supabaseUrl}/${bucketPath}/${imageName}`; //supbaseUrl from supabase.js api

  //1- Create the cabin
  let query = supabase.from("cabins");

  // (A) Creating: if there is no id so we Creating cabin
  if (!id) {
    query = query.insert([{ ...newCabin, image: imagePath }]);
  }

  // (B) Editing: if the is id then we are editing
  if (id) {
    query = query.update({ ...newCabin, image: imagePath }).eq("id", id);
  }

  // select and single will return the inserted table row as the data
  const { data, error } = await query.select().single();
  if (error) {
    console.error(error);
    throw new Error("Cabin could not be created");
  }

  //if there is a path so return form here because the image is already uploaded before
  if (hasImagePath) return data;

  //2-Upload the image
  const { error: storageError } = await supabase.storage
    .from("cabin-images")
    .upload(imageName, newCabin.image);

  //3-Delete the cabin if there was an error uploading image
  if (storageError) {
    await supabase.from("cabins").delete().eq("id", data.id);
    if (storageError) {
      console.error(storageError);
      throw new Error(
        "Cabin could not be uploaded and the cabin was not created",
      );
    }
  }

  return data;
}

export async function deleteCabin(id) {
  const { data, error } = await supabase.from("cabins").delete().eq("id", id);

  if (error) {
    console.error(error);
    throw new Error("Cabin could not be deleted");
  }

  return data;
}
