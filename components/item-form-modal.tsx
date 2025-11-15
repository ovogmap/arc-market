"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ItemCategory } from "@/lib/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { XIcon } from "lucide-react";
import { useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import { Textarea } from "./ui/textarea";

export const itemCategories: ItemCategory[] = [
  "설계도",
  "총기",
  "총기 모드",
  "아이템",
];

const itemFormSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  count: z.number().min(1),
  tradeItems: z.array(
    z.object({
      name: z.string().min(1),
      count: z.number().min(1),
    })
  ),
  type: z.enum(["sell", "buy"]),
  category: z.enum(itemCategories as [string, ...string[]]),
});

type ItemForm = z.infer<typeof itemFormSchema>;

export function DialogDemo() {
  const [open, setOpen] = useState(false);
  const { control, register, handleSubmit, watch, setValue, reset } =
    useForm<ItemForm>({
      resolver: zodResolver(itemFormSchema),
      defaultValues: {
        name: "",
        description: "",
        count: 1,
        tradeItems: [{ name: "", count: 1 }],
        type: "sell",
        category: "",
      },
    });

  const { fields, append, remove } = useFieldArray({
    control: control,
    name: "tradeItems",
    rules: { maxLength: 3 },
  });

  const onSubmit = (data: ItemForm) => {
    console.log(data);
  };

  const handleOpenChange = (open: boolean) => {
    setOpen(open);
    if (!open) {
      reset();
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogTrigger asChild>
          <Button className="cursor-pointer">판매/구매 작성</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>판매/구매 작성</DialogTitle>
            <DialogDescription>
              판매/구매 아이템을 작성해주세요.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-row items-center justify-between">
            <Tabs
              // eslint-disable-next-line react-hooks/incompatible-library
              value={watch("type")}
              onValueChange={(value) =>
                setValue("type", value as "sell" | "buy", {
                  shouldValidate: true,
                })
              }
            >
              <TabsList>
                <TabsTrigger
                  className="cursor-pointer 
                data-[state=active]:dark:text-green-400 data-[state=active]:dark:bg-green-500/20
                data-[state=active]:bg-green-500/10 data-[state=active]:text-green-700 text-foreground"
                  value="sell"
                >
                  판매
                </TabsTrigger>
                <TabsTrigger
                  className="cursor-pointer 
                data-[state=active]:dark:text-blue-400 data-[state=active]:dark:bg-blue-500/20
                data-[state=active]:bg-blue-500/10 data-[state=active]:text-blue-700 text-foreground"
                  value="buy"
                >
                  구매
                </TabsTrigger>
              </TabsList>
            </Tabs>
            <Select
              value={watch("category")}
              onValueChange={(value) =>
                setValue("category", value, {
                  shouldValidate: true,
                })
              }
            >
              <SelectTrigger className="w-[120px] cursor-pointer">
                <SelectValue placeholder="카테고리 선택" />
              </SelectTrigger>
              <SelectContent>
                {itemCategories.map((category) => (
                  <SelectItem
                    className="cursor-pointer"
                    key={category}
                    value={category}
                  >
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="item-name">아이템 이름</Label>
              <Input
                autoFocus
                id="item-name"
                placeholder="아이템의 정확한 이름을 작성해주세요."
                {...register("name")}
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="item-description">아이템 설명</Label>
              <Textarea
                id="item-description"
                placeholder="아이템의 설명을 작성해주세요."
                rows={4}
                className="resize-none"
                {...register("description")}
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="item-count">아이템 수량</Label>
              <Input
                id="item-count"
                placeholder="아이템의 수량을 작성해주세요."
                {...register("count")}
              />
            </div>
            <div className="grid gap-3">
              {fields.map((field, index) => (
                <div key={index} className="flex flex-row items-end  gap-2">
                  <div className="flex-1 grid gap-3">
                    <Label htmlFor="item-trade-items">교환 아이템</Label>
                    <Input
                      id="item-trade-items"
                      {...register(`tradeItems.${index}.name`)}
                      placeholder="아이템 명을 작성해주세요."
                    />
                  </div>
                  <div className="w-[100px] grid gap-3">
                    <Label htmlFor="item-trade-items">수량</Label>
                    <Input
                      type="number"
                      id="item-trade-items-count"
                      {...register(`tradeItems.${index}.count`)}
                      placeholder="수량"
                      min={1}
                    />
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    className="cursor-pointer"
                    size="icon"
                    onClick={() => remove(index)}
                  >
                    <XIcon className="size-4" />
                  </Button>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                className="cursor-pointer"
                onClick={() => append({ name: "", count: 1 })}
              >
                + 추가
              </Button>
            </div>
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">취소</Button>
            </DialogClose>
            <Button type="submit">등록</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
