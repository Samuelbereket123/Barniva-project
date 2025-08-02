import { SignUp } from "@clerk/nextjs";
 
export default function Page() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <SignUp 
        appearance={{
          elements: {
            card: 'shadow-lg rounded-2xl',
            headerTitle: 'text-2xl font-bold text-gray-900',
            headerSubtitle: 'text-gray-600',
            formFieldLabel: 'text-gray-700 font-medium',
            formButtonPrimary: 'bg-green-600 hover:bg-green-700 text-sm normal-case',
            footerActionLink: 'text-green-600 hover:text-green-700',
            dividerLine: 'bg-gray-200',
            dividerText: 'text-gray-400',
            socialButtonsBlockButton: 'border-gray-300 hover:bg-gray-50',
            socialButtonsBlockButtonText: 'text-gray-700',
            formFieldInput: 'border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500',
          },
        }}
      />
    </div>
  );
}
