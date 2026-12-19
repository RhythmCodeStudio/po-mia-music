// import from react-toastify
import { toast } from "react-toastify";
//  import components
import PushNotificationSubscriptionManager from "./push-notification-subscription-manager";
import Button from "./button";
// import icon
import { RiCloseCircleFill } from "react-icons/ri";

interface ToastContentProps {
  // You can add props here if needed in the future
  message?: string;
  component?: React.ReactNode;
}

export default function ToastContent({
  message,
  component,
}: ToastContentProps) {
  return (
    <div>
      <Button
        onClick={() => toast.dismiss()}
        className="absolute top-2 right-2 p-1"
        ariaLabel="Close notification"
        icon={<RiCloseCircleFill size={18} className="icon-shadow" />}
      />

      <div className="mt-6 flex flex-col items-center text-center text-shadow-black-background-black rounded-2xl">
         <p>
          {message || (
            <>
              Subscribe to notifications to stay up to date with the latest from
              <br />
              <span className="font-indie-flower">po mia</span>.
            </>
          )}
        </p>
        <div className="my-2 flex flex-col justify-center items-center">
          {component || (
            <PushNotificationSubscriptionManager
              renderedAs="button"
              buttonClassName="flex items-center justify-center font-semibold text-white rounded-full border-border-default border-2 shadow-white shadow-md px-4 py-2 active:scale-95 transition duration-200 ease-in-out rainbow-gradient-hover bg-black/50 hover:shadow-lg"
            />
          )}
        </div>
      </div>
    </div>
  );
}
