import { DialogDemo } from "@/components/item-form-modal";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

export default function GlobalHeader({ auth }: { auth: boolean }) {
  return (
    <header className="sticky top-0 z-50 flex flex-row items-center justify-between w-full border-b-1 p-4 bg-background">
      <h1 className="text-4xl font-bold">Hello World</h1>
      <div className="flex flex-row items-center gap-4">
        <DialogDemo />
        {auth ? (
          <Button variant="ghost" className="cursor-pointer">
            로그아웃
          </Button>
        ) : (
          <Button variant="ghost" className="cursor-pointer">
            로그인
          </Button>
        )}
        <ThemeToggle />
      </div>
    </header>
  );
}
