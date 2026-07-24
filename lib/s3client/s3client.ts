import {
  PutObjectCommand,
  DeleteObjectCommand,
  S3Client,
  GetObjectCommand,
} from "@aws-sdk/client-s3";
import { NextResponse } from "next/server";

const s3Client = new S3Client({
  endpoint: process.env.NEO_STORAGE_ENDPOINT,
  region: process.env.NEO_STORAGE_REGION,
  credentials: {
    accessKeyId: `${process.env.NEO_STORAGE_ACCESS_KEY}`,
    secretAccessKey: `${process.env.NEO_STORAGE_SECRET_KEY}`,
  },
});

export const createFile = async ({
  file,
  key,
  bucket,
}: {
  file: File;
  key: string;
  bucket: string;
}) => {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key, // Define the file path/key in the bucket
    Body: buffer,
    ContentType: file.type,
    ACL: "public-read-write",
  });
  await s3Client.send(command);
};

export const createFilePrivate = async ({
  file,
  key,
  bucket,
}: {
  file: File;
  key: string;
  bucket: string;
}) => {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key, // Define the file path/key in the bucket
    Body: buffer,
    ContentType: file.type,
    ACL: "private",
  });
  await s3Client.send(command);
};

export const deleteFile = async ({
  key,
  bucket,
}: {
  key: string;
  bucket: string;
}) => {
  const command = new DeleteObjectCommand({
    Bucket: bucket,
    Key: key, // Define the file path/key in the bucket
  });
  await s3Client.send(command);
};

export const getFile = async ({
  key,
  bucket,
}: {
  key: string;
  bucket: string;
}) => {
  const command = new GetObjectCommand({
    Bucket: bucket,
    Key: key, // Define the file path/key in the bucket
  });
  try {
    return await s3Client.send(command);
  } catch (error) {
    return NextResponse.json(
      { error: "File tidak ditemukan" },
      { status: 404 },
    );
  }
};

export const getFilePrivate = async ({
  key,
  bucket,
}: {
  key: string;
  bucket: string;
}) => {
  const command = new GetObjectCommand({
    Bucket: bucket,
    Key: key, // Define the file path/key in the bucket
  });
  try {
    const response = await s3Client.send(command);
    return response;
  } catch (error) {
    return NextResponse.json(
      { error: "File tidak ditemukan" },
      { status: 404 },
    );
  }
};
