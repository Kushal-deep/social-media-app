

import React, { useEffect, useRef, useState } from 'react';
import { FaPlus, FaSpinner } from "react-icons/fa";
import { IoIosCloseCircle } from "react-icons/io";
import { toast } from 'react-toastify';
import { createPost, fileUpload, getPostById, updatePost } from '../services/Post';
import { getAuthToken } from '../helpers/localstorage';
import { useNavigate } from 'react-router-dom';

const CreatePost = () => {
  const [caption, setCaption] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const navigate = useNavigate();

  const fetchPostById = async (postId) => {
    const token = getAuthToken();
    const { data } = await getPostById(postId, token);
    if (data.success) {
      setCaption(data.data.text);
      setPreview(data.data.image);
    }
  };

  const currentMode = window.location.href.includes('/edit-post') ? "edit" : "add";

  useEffect(() => {
    if (currentMode === "add") return;
    const postId = window.location.href.split('/').pop();
    fetchPostById(postId);
  }, []);

  const handleRemoveImage = (e) => {
    e.stopPropagation();
    setFile(null);
    setPreview(null);
    inputRef.current.value = null;
  };

  const handlePost = async () => {
    if (!file && !caption) {
      toast.error("Please fill all required fields!!");
      return;
    }

    if (currentMode === "edit" && !file) {
      toast.error("please change the image");
      return;
    }

    setLoading(true);
    try {
      let uploadedUrl = '';

      if (!file) {
        toast.error("Image is missing!");
        setLoading(false);
        return;
      }

      const formData = new FormData();
      formData.append("file", file);
      const response = await fileUpload(formData);
      uploadedUrl = response?.data?.data?.file_url;

      const payload = {
        text: caption,
        image: uploadedUrl
      };

      const token = getAuthToken();

      if (currentMode === "edit") {
        const postId = window.location.href.split('/')?.pop();
        const { data } = await updatePost(payload, token, postId);
        if (!data.success) return;

        toast.success("Post updated successfully");
        setCaption('');
        setFile(null);
        setPreview(null);
        inputRef.current.value = null;
        navigate('/my-posts');
        return;
      }

      const { data: createResponse } = await createPost(payload, token);
      if (!createResponse.success) return;

      toast.success("Post created successfully");
      setCaption('');
      setFile(null);
      setPreview(null);
      inputRef.current.value = null;

    } catch (error) {
      console.error("error", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#321b15] p-4 sm:p-6 md:p-10">
      <div className="w-full bg-[#ECE5D8] rounded-xl shadow-lg p-4 sm:p-6 flex flex-col gap-4 max-w-md md:max-w-xl lg:max-w-2xl">
        
        {/* Image Upload Section */}
        {preview ? (
          <div className="relative w-full h-52 sm:h-60 md:h-64 lg:h-72 border-2 border-dashed border-[#321b15] rounded-lg overflow-hidden">
            <img
              src={preview}
              alt="preview"
              className="w-full h-full object-cover rounded-lg"
            />
            <IoIosCloseCircle
              size={30}
              className="absolute top-2 right-2 text-red-600 bg-white rounded-full cursor-pointer hover:text-red-800 transition"
              onClick={handleRemoveImage}
            />
          </div>
        ) : (
          <label className="w-full h-52 sm:h-60 md:h-64 lg:h-72 border-2 border-dashed border-[#321b15] rounded-lg flex flex-col items-center justify-center text-[#321b15] cursor-pointer hover:bg-[#d8cec0] transition">
            <FaPlus size={32} />
            <input
              onChange={handleFileChange}
              type="file"
              accept="image/*"
              hidden
              ref={inputRef}
            />
            <span className="mt-2 text-sm">Click to upload an image</span>
          </label>
        )}

        {/* Caption Textarea */}
        <textarea
          value={caption}
          placeholder="Enter caption..."
          onChange={(e) => setCaption(e.target.value)}
          className="w-full min-h-[100px] border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-[#321b15] resize-none text-sm sm:text-base"
        />

        {/* Post Button */}
        <button
          onClick={handlePost}
          disabled={loading}
          className={`w-full bg-[#321b15] text-white py-2 rounded-md transition duration-200 hover:bg-[#4e3933] flex items-center justify-center gap-2 ${
            loading ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
          }`}
        >
          {loading ? (
            <FaSpinner className="animate-spin" />
          ) : currentMode === "add" ? (
            'Post'
          ) : (
            'Update Post'
          )}
        </button>
      </div>
    </div>
  );
};

export default CreatePost;
