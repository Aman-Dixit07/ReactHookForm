import * as z from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const userSchema = z
  .object({
    username: z
      .string()
      .min(3, "Username must be at last 3 characters")
      .max(40, "username should not exceed 40 characters")
      .regex(/^[a-zA-Z0-9]+$/, "Only letters,numbers,underscore allowed"),
    email: z
      .email()
      .regex(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "enter valid email"
      ),
    password: z.string().min(6, "atleast 6").max(16, "not more than 16"),

    confirmPassword: z.string(),
    accountType: z.enum(["Personal", "Bussiness"]),
    company: z.object({
      name: z.string().min(2, "name more than 2").optional(),
      taxId: z
        .string()
        .regex(/^[0-9]{3}-[0-9]{3}/, "Format: XXX-XXX")
        .optional(),
    }),

    preference: z.object({
      newsletter: z.boolean(),
      notifications: z.boolean(),
    }),

    socialMedia: z.array(z.string()).max(3, "max 3 accoutns"),
    avatar: z.instanceof(FileList).optional(),

    termAccept: z
      .boolean()
      .refine((val) => val, "please accept the term and conditions"),
  })
  .refine((data) => data.password == data.confirmPassword, {
    message: "Password doesnt match",
    path: ["confirmPassword"],
  });

const UserRegister = () => {
  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(userSchema),
    defaultValues: {
      accountType: "Personal",
      preference: {
        newsletter: true,
        notifications: false,
      },
      socialMedia: [],
    },
  });

  const accountType = watch("accountType");

  const submitForm = (data) => {
    console.log("hello");
    console.log(data);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h5 className="text-2xl font-bold text-gray-800 mb-6">Register User</h5>
      <div className="bg-white">
        <form
          onSubmit={handleSubmit(submitForm)}
          className="space-y-6 text-gray-800"
        >
          {/* username */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Username*
            </label>
            <input
              placeholder="Enter your username"
              {...register("username")}
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none ${
                errors.username ? "border-red-500" : "border-gray-300"
              } `}
            />
            {errors.username && (
              <p className="mt-1 text0sm text-red-600">
                {errors.username.message}
              </p>
            )}
          </div>

          {/* email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email*
            </label>
            <input
              placeholder="Enter your email"
              {...register("email")}
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none ${
                errors.email ? "border-red-500" : "border-gray-300"
              } `}
            />
            {errors.email && (
              <p className="mt-1 text0sm text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password*
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              {...register("password")}
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none ${
                errors.password ? "border-red-500" : "border-gray-300"
              } `}
            />
            {errors.password && (
              <p className="mt-1 text0sm text-red-600">
                {errors.password.message}
              </p>
            )}
          </div>

          {/*confirm password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              confirm Password*
            </label>
            <input
              type="password"
              placeholder="Re-Enter your password"
              {...register("confirmPassword")}
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none ${
                errors.confirmPassword ? "border-red-500" : "border-gray-300"
              } `}
            />
            {errors.confirmPassword && (
              <p className="mt-1 text0sm text-red-600">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* account type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              AccType*
            </label>
            <div className="flex space-x-4">
              {["Personal", "Bussiness"].map((type) => (
                <label key={type} className="flex items-center">
                  <input
                    type="radio"
                    value={type}
                    {...register("accountType")}
                    className="h-4 w-4  text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 capitalize text-gray-800">{type}</span>
                </label>
              ))}
            </div>
          </div>

          {accountType == "Bussiness" && (
            <div className="border-t pt-4 space-y-4">
              <h5 className="text-lg font-medium text-gray-800">
                Business Information
              </h5>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Company Name
                </label>
                <input
                  placeholder="Enter your company name"
                  {...register("company.name")}
                  className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none ${
                    errors?.company?.name ? "border-red-500" : "border-gray-300"
                  } `}
                />
                {errors.company?.name && (
                  <p className="mt-1 text0sm text-red-600">
                    {errors.company?.name?.message}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tax Id
                </label>
                <input
                  placeholder="Enter your tax id"
                  {...register("company.taxId")}
                  className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none ${
                    errors?.company?.taxId
                      ? "border-red-500"
                      : "border-gray-300"
                  } `}
                />
                {errors.company?.taxId && (
                  <p className="mt-1 text0sm text-red-600">
                    {errors.company?.taxId?.message}
                  </p>
                )}
              </div>
            </div>
          )}
          {/* social media */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Social Media*
            </label>
            <div className="flex space-x-4">
              <Controller
                name="socialMedia"
                control={control}
                render={({ field }) => (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {["facebook", "instagram", "youtube", "linkedin"].map(
                      (item) => (
                        <label
                          key={item}
                          className={`flex items-center p-2 border rounded-md cursor-pointer ${
                            field.value.includes(item)
                              ? "border-blue-500 bg-blue-50"
                              : "border-gray-300"
                          }`}
                        >
                          <input
                            type="checkbox"
                            className="h-4 w-4 text-blue-600 rounded"
                            value={item}
                            checked={field.value.includes(item)}
                            onChange={(e) => {
                              const value = e.target.value;
                              const newValue = e.target.checked
                                ? [...field.value, value]
                                : field.value.filter((v) => v !== value);
                              field.onChange(newValue);
                            }}
                          />
                          <span className="ml-2 capitalize text-blue-600">
                            {item}
                          </span>
                        </label>
                      )
                    )}
                  </div>
                )}
              />
              {errors.socialMedia && (
                <p className="mt-1 text0sm text-red-600">
                  {errors.socialMedia.message}
                </p>
              )}
            </div>
          </div>

          {/* preference */}
          <div className="border-t pt-4">
            <h5 className="text-lg font-medium text-gray-800 mb-3">
              Prefrences
            </h5>
            <div className="space-y-3">
              <label className="flex items-center">
                <input type="checkbox" {...register("preference.newsletter")} />
                <span className="ml-2 text-sm text-gray-700">
                  Subscribe to newsletter
                </span>
              </label>

              <label className="flex items-center">
                <input
                  type="checkbox"
                  {...register("preference.notifications")}
                />
                <span className="ml-2 text-sm text-gray-700">
                  toggle notifications
                </span>
              </label>
            </div>
          </div>
          {/* profile */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Profile Picture
            </label>
            <input
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none ${
                errors?.avatar ? "border-red-500" : "border-gray-300"
              } `}
              type="file"
              accept="image/jpeg,image/png"
              {...register("avatar")}
            />
            {errors.avatar && (
              <p className="mt-1 text0sm text-red-600">
                {errors.avatar.message}
              </p>
            )}
          </div>

          {/* Term accepted */}
          <div>
            <label className="flex items-start">
              <input
                type="checkbox"
                {...register("termAccept")}
                className="h-4 w-4 mt-1 text-blue-600 rounded"
              />
              <span className="ml-2 text-sm text-gray-700">
                I accept the terms and conditions and privacy policy.
              </span>
            </label>
            {errors.termAccept && (
              <p className="mt-1 text0sm text-red-600">
                {errors.termAccept.message}
              </p>
            )}
          </div>
          {/* submit button */}
          <div>
            <button
              className={`w-full py-3 px-4 rounded-md shadow-sm text-sm font-medium text-white outline-none ${
                isSubmitting
                  ? "bg-blue-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Creating Account..." : "Create Account"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserRegister;
