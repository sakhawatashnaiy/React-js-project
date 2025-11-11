import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// ✅ Define Zod schema for validation
const formSchema = z.object({
  country: z.string().min(1, "Please select your country"),
  classPref: z.string().min(1, "Please select a class preference"),
  gender: z.string().min(1, "Please select your gender"),
  city: z.string().min(1, "Please select your city"),
  course: z.string().min(1, "Please select a course"),
  fullname: z.string().min(3, "Full name is required"),
  fathername: z.string().min(3, "Father name is required"),
  email: z.string().email("Enter a valid email"),
  phone: z
    .string()
    .regex(/^\d{11}$/, "Phone must be 11 digits"),
  cnic: z
    .string()
    .regex(/^\d{13}$/, "CNIC must be 13 digits"),
  qualification: z.string().min(1, "Please select your qualification"),
  address: z.string().min(10, "Address must be at least 10 characters"),
});

const Formvali = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data) => {
    console.log("✅ Form Submitted:", data);
    alert("Form submitted successfully!");
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6 border rounded-lg p-8 shadow-lg"
      >
        {/* Select Country */}
        <div>
          <label className="block text-sm font-medium text-blue-700 mb-1">
            Select country
          </label>
          <select
            {...register("country")}
            className={`w-full border rounded-md p-3 outline-none ${
              errors.country ? "border-red-500" : "border-green-400"
            }`}
          >
            <option value="">Select country</option>
            <option>Pakistan</option>
            <option>India</option>
            <option>USA</option>
          </select>
          {errors.country && (
            <p className="text-red-500 text-sm mt-1">{errors.country.message}</p>
          )}
        </div>

        {/* Class Preference */}
        <div>
          <label className="block text-sm font-medium text-blue-700 mb-1">
            Select class preference
          </label>
          <select
            {...register("classPref")}
            className={`w-full border rounded-md p-3 outline-none ${
              errors.classPref ? "border-red-500" : "border-green-400"
            }`}
          >
            <option value="">Select class preference</option>
            <option>Online</option>
            <option>On-site</option>
          </select>
          {errors.classPref && (
            <p className="text-red-500 text-sm mt-1">
              {errors.classPref.message}
            </p>
          )}
        </div>

        {/* Gender */}
        <div>
          <label className="block text-sm font-medium text-blue-700 mb-1">
            Select gender
          </label>
          <select
            {...register("gender")}
            className={`w-full border rounded-md p-3 outline-none ${
              errors.gender ? "border-red-500" : "border-green-400"
            }`}
          >
            <option value="">Select gender</option>
            <option>Male</option>
            <option>Female</option>
          </select>
          {errors.gender && (
            <p className="text-red-500 text-sm mt-1">{errors.gender.message}</p>
          )}
        </div>

        {/* City */}
        <div>
          <label className="block text-sm font-medium text-blue-700 mb-1">
            Select city
          </label>
          <select
            {...register("city")}
            className={`w-full border rounded-md p-3 outline-none ${
              errors.city ? "border-red-500" : "border-green-400"
            }`}
          >
            <option value="">Select city</option>
            <option>Karachi</option>
            <option>Lahore</option>
            <option>Islamabad</option>
          </select>
          {errors.city && (
            <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>
          )}
        </div>

        {/* Course */}
        <div>
          <label className="block text-sm font-medium text-blue-700 mb-1">
            Select course or event
          </label>
          <select
            {...register("course")}
            className={`w-full border rounded-md p-3 outline-none ${
              errors.course ? "border-red-500" : "border-green-400"
            }`}
          >
            <option value="">Select course</option>
            <option>Web Development</option>
            <option>Graphic Design</option>
          </select>
          {errors.course && (
            <p className="text-red-500 text-sm mt-1">{errors.course.message}</p>
          )}
        </div>

        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium text-blue-700 mb-1">
            Full name
          </label>
          <input
            {...register("fullname")}
            type="text"
            placeholder="Full name"
            className={`w-full border rounded-md p-3 outline-none ${
              errors.fullname ? "border-red-500" : "border-green-400"
            }`}
          />
          {errors.fullname && (
            <p className="text-red-500 text-sm mt-1">{errors.fullname.message}</p>
          )}
        </div>

        {/* Father Name */}
        <div>
          <label className="block text-sm font-medium text-blue-700 mb-1">
            Father name
          </label>
          <input
            {...register("fathername")}
            type="text"
            placeholder="Father name"
            className={`w-full border rounded-md p-3 outline-none ${
              errors.fathername ? "border-red-500" : "border-green-400"
            }`}
          />
          {errors.fathername && (
            <p className="text-red-500 text-sm mt-1">
              {errors.fathername.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-blue-700 mb-1">
            Email
          </label>
          <input
            {...register("email")}
            type="email"
            placeholder="Email"
            className={`w-full border rounded-md p-3 outline-none ${
              errors.email ? "border-red-500" : "border-green-400"
            }`}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-blue-700 mb-1">
            Phone
          </label>
          <input
            {...register("phone")}
            type="text"
            placeholder="03XXXXXXXXX"
            className={`w-full border rounded-md p-3 outline-none ${
              errors.phone ? "border-red-500" : "border-green-400"
            }`}
          />
          {errors.phone && (
            <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
          )}
        </div>

        {/* CNIC */}
        <div>
          <label className="block text-sm font-medium text-blue-700 mb-1">
            CNIC
          </label>
          <input
            {...register("cnic")}
            type="text"
            placeholder="13 digit CNIC"
            className={`w-full border rounded-md p-3 outline-none ${
              errors.cnic ? "border-red-500" : "border-green-400"
            }`}
          />
          {errors.cnic && (
            <p className="text-red-500 text-sm mt-1">{errors.cnic.message}</p>
          )}
        </div>

        {/* Qualification */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-blue-700 mb-1">
            Last qualification
          </label>
          <select
            {...register("qualification")}
            className={`w-full border rounded-md p-3 outline-none ${
              errors.qualification ? "border-red-500" : "border-green-400"
            }`}
          >
            <option value="">Select last qualification</option>
            <option>Matric</option>
            <option>Intermediate</option>
            <option>Undergraduate</option>
            <option>Graduate</option>
          </select>
          {errors.qualification && (
            <p className="text-red-500 text-sm mt-1">
              {errors.qualification.message}
            </p>
          )}
        </div>

        {/* Address */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-blue-700 mb-1">
            Address
          </label>
          <textarea
            {...register("address")}
            rows="3"
            placeholder="Complete address"
            className={`w-full border rounded-md p-3 outline-none resize-none ${
              errors.address ? "border-red-500" : "border-green-400"
            }`}
          ></textarea>
          {errors.address && (
            <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>
          )}
        </div>

        {/* Submit */}
        <div className="md:col-span-2 flex justify-center pt-4">
          <button
            type="submit"
            className="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-3 rounded-md transition duration-200"
          >
            Submit Form
          </button>
        </div>
      </form>
    </div>
  );
};

export default Formvali;
